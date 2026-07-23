import { factories } from '@strapi/strapi';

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

    // 1. Save message to Database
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
      strapi.log.info("DATa saved to database")
    } catch (err) {
      strapi.log.error('Failed to save contact message to database:', err);
      return ctx.internalServerError('Could not save your message. Please try again later.');
    }

    // 2. Target email address configuration (send to contact@samirsharmapoudel.com.np)
    const recipientEmail = process.env.NOTIFICATION_EMAIL || 'contact@samirsharmapoudel.com.np';
    const senderEmail = process.env.DEFAULT_FROM || 'noreply@samirsharmapoudel.com.np';

    // 3. Send email using Strapi's Email Plugin (which reads provider & credentials from config/plugins.ts)
    let emailSent = false;
    let emailNote = '';

    try {
      await strapi.plugin('email').service('email').send({
        to: recipientEmail,
        from: senderEmail,
        replyTo: cleanedEmail,
        subject: `[Portfolio Contact] ${cleanedSubject}`,
        text: `New contact form submission:\n\nName: ${cleanedName}\nEmail: ${cleanedEmail}\nSubject: ${cleanedSubject}\n\nMessage:\n${cleanedMessage}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff;">
            <h2 style="color: #1e293b; margin-top: 0; font-size: 20px; font-weight: 700;">New Portfolio Contact Message</h2>
            <div style="background-color: #f8fafc; border-left: 4px solid #2563eb; padding: 16px; margin: 16px 0; border-radius: 6px;">
              <p style="margin: 0 0 8px 0; color: #334155;"><strong>From:</strong> ${cleanedName} (&lt;<a href="mailto:${cleanedEmail}" style="color: #2563eb; text-decoration: none;">${cleanedEmail}</a>&gt;)</p>
              <p style="margin: 0; color: #334155;"><strong>Subject:</strong> ${cleanedSubject}</p>
            </div>
            <h3 style="color: #475569; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 20px; margin-bottom: 8px;">Message Content</h3>
            <div style="background: #ffffff; padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; white-space: pre-wrap; color: #1e293b; font-size: 15px; line-height: 1.6;">${cleanedMessage}</div>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0 16px 0;" />
            <p style="font-size: 12px; color: #94a3b8; margin: 0;">This email was sent automatically from your portfolio contact form (<a href="https://samirsharmapoudel.com.np" style="color: #64748b;">samirsharmapoudel.com.np</a>) and saved to your database.</p>
          </div>
        `,
      });
      emailSent = true;
      strapi.log.info(`Contact message email sent via Strapi Email Plugin config to ${recipientEmail}`);
    } catch (err) {
        strapi.log.error('Email send failed:', err);
        console.error('RAW ERROR:', err);
        emailNote = 'Message saved in database, but email delivery failed.';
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
