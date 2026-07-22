import { factories } from '@strapi/strapi';
import nodemailer from 'nodemailer';

export default factories.createCoreController('api::contact-message.contact-message', ({ strapi }) => ({
  async create(ctx) {
    const bodyData = ctx.request.body?.data || ctx.request.body || {};
    const { name, email, subject, message } = bodyData;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return ctx.badRequest('Name is required.');
    }
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return ctx.badRequest('A valid email address is required.');
    }
    if (!subject || typeof subject !== 'string' || !subject.trim()) {
      return ctx.badRequest('Subject is required.');
    }
    if (!message || typeof message !== 'string' || !message.trim()) {
      return ctx.badRequest('Message is required.');
    }

    const cleanedName = name.trim();
    const cleanedEmail = email.trim();
    const cleanedSubject = subject.trim();
    const cleanedMessage = message.trim();

    // 1. Save to Database
    let savedEntry;
    try {
      savedEntry = await strapi.documents('api::contact-message.contact-message').create({
        data: {
          name: cleanedName,
          email: cleanedEmail,
          subject: cleanedSubject,
          message: cleanedMessage,
          isRead: false,
        },
      });
    } catch (err) {
      strapi.log.error('Failed to save contact message to database:', err);
      return ctx.internalServerError('Could not save your message. Please try again later.');
    }

    // 2. Fetch destination email (from env or profile entity)
    let recipientEmail = process.env.NOTIFICATION_EMAIL || process.env.SMTP_TO || process.env.SMTP_USER;
    if (!recipientEmail) {
      try {
        const profile = await strapi.documents('api::profile.profile').findFirst();
        if (profile?.email) {
          recipientEmail = profile.email;
        }
      } catch (err) {
        strapi.log.warn('Could not fetch profile email for contact message notification:', err);
      }
    }

    // 3. Send Email via Nodemailer if SMTP configured
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    let emailSent = false;
    let emailNote = '';

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465, // true for 465, false for other ports
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const targetTo = recipientEmail || smtpUser;

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"${cleanedName}" <${smtpUser}>`,
          replyTo: cleanedEmail,
          to: targetTo,
          subject: `[Portfolio Contact] ${cleanedSubject}`,
          text: `New contact form submission:\n\nName: ${cleanedName}\nEmail: ${cleanedEmail}\nSubject: ${cleanedSubject}\n\nMessage:\n${cleanedMessage}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
              <h2 style="color: #2563eb; margin-top: 0;">New Portfolio Contact Message</h2>
              <p><strong>From:</strong> ${cleanedName} (&lt;<a href="mailto:${cleanedEmail}">${cleanedEmail}</a>&gt;)</p>
              <p><strong>Subject:</strong> ${cleanedSubject}</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 15px 0;" />
              <p><strong>Message:</strong></p>
              <div style="background: #f9fafb; padding: 15px; border-radius: 6px; white-space: pre-wrap; color: #374151;">${cleanedMessage}</div>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0 10px 0;" />
              <p style="font-size: 12px; color: #6b7280;">This message was submitted via your Portfolio contact form and saved to your Strapi database.</p>
            </div>
          `,
        });

        emailSent = true;
        strapi.log.info(`Contact message email sent successfully to ${targetTo}`);
      } catch (err) {
        strapi.log.error('Failed to send contact message notification email:', err);
        emailNote = 'Message saved in database, but email delivery failed. Check SMTP configuration.';
      }
    } else {
      strapi.log.info('SMTP not fully configured in environment variables (SMTP_HOST, SMTP_USER, SMTP_PASS). Message saved in Strapi DB.');
      emailNote = 'Message saved in database. SMTP configuration required to receive direct emails.';
    }

    return ctx.created({
      data: savedEntry,
      meta: {
        emailSent,
        emailNote,
      },
    });
  },
}));
