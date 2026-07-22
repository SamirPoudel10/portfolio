import { createFileRoute } from '@tanstack/react-router'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import {
  FaFacebook,
  FaGithub,
  FaGoogleScholar,
  FaInstagram,
  FaLinkedin,
  FaResearchgate,
  FaXTwitter,
} from 'react-icons/fa6'
import { useState, type ComponentType, type FormEvent } from 'react'
import { formatProfileLocation, getProfileLocationHref, hasProfileLocation } from '../lib/locationUtils'
import { useProfile } from '../lib/useProfile'
import type { SocialLinkPlatform } from '../types/sharedComponent'
import { SectionHeading } from './-components/SectionHeading'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

interface ContactFormState {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

const initialForm: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaXTwitter,
  'google-scholar': FaGoogleScholar,
  researchgate: FaResearchgate,
  instagram: FaInstagram,
  facebook: FaFacebook,
}

function platformLabel(platform: SocialLinkPlatform | string): string {
  const key = platform.trim()
  switch (key) {
    case 'google-scholar':
      return 'Google Scholar'
    case 'researchgate':
      return 'ResearchGate'
    case 'linkedin':
      return 'LinkedIn'
    case 'github':
      return 'GitHub'
    case 'twitter':
      return 'X / Twitter'
    case 'instagram':
      return 'Instagram'
    case 'facebook':
      return 'Facebook'
    default:
      return key
  }
}

function validateForm(form: ContactFormState): FormErrors {
  const errors: FormErrors = {}

  if (!form.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!form.subject.trim()) {
    errors.subject = 'Please add a subject line.'
  } else if (form.subject.trim().length < 5) {
    errors.subject = 'Subject must be at least 5 characters.'
  }

  if (!form.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (form.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.'
  }

  return errors
}

function ContactPage() {
  const profile = useProfile()
  const [form, setForm] = useState<ContactFormState>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormState, boolean>>>({})
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (touched[field]) {
      setErrors(validateForm({ ...form, [field]: value }))
    }
  }

  const handleBlur = (field: keyof ContactFormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validateForm(form))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })

    const validationErrors = validateForm(form)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    setSubmitStatus('submitting')
    setErrorMessage(null)

    try {
      const strapiUrl = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337/api'
      const response = await fetch(`${strapiUrl}/contact-messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: {
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          },
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData?.error?.message || 'Failed to send your message. Please try again.')
      }

      setSubmitStatus('success')
      setForm(initialForm)
      setTouched({})
      setErrors({})
    } catch (err) {
      console.error('Contact form submission error:', err)
      setSubmitStatus('error')
      setErrorMessage(err instanceof Error ? err.message : 'An error occurred while sending your message.')
    }
  }

  const inputClass = (field: keyof ContactFormState) =>
    `w-full rounded-lg border bg-background px-4 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
      touched[field] && errors[field]
        ? 'border-destructive focus:ring-destructive/30'
        : 'border-input hover:border-primary/40'
    }`

  const location = profile?.location

  const contactChannels = [
    ...(profile?.email
      ? [{ label: 'Email' as const, value: profile.email, href: `mailto:${profile.email}` }]
      : []),
    ...(profile?.phone
      ? [
          {
            label: 'Phone' as const,
            value: String(profile.phone),
            href: `tel:${profile.phone}`,
          },
        ]
      : []),
    ...(hasProfileLocation(location)
      ? [
          {
            label: 'Based in' as const,
            value: formatProfileLocation(location) ?? '',
            href: getProfileLocationHref(location),
          },
        ]
      : []),
  ]

  const socialCards = (profile?.socialLinks ?? [])
    .map((link) => {
      const platformKey = link.platform.trim().toLowerCase()
      const Icon = socialIcons[platformKey]
      if (!Icon || !link.url) return null
      return {
        id: link.id,
        label: platformLabel(link.platform),
        icon: Icon,
        url: link.url,
      }
    })
    .filter(Boolean) as {
    id: number
    label: string
    icon: ComponentType<{ className?: string }>
    url: string
  }[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something impactful"
        description={
          profile?.tagLine ||
          'Whether you are looking for an electrical engineering consultant, need power system & grid architecture advisory, or want to collaborate — I would love to hear from you.'
        }
      />

      <div className="grid gap-10 lg:grid-cols-5">
        <aside className="space-y-6 lg:col-span-2">
          {contactChannels.length > 0 ? (
            <div className="space-y-3">
              {contactChannels.map((channel) => {
                const content = (
                  <>
                    {channel.label === 'Email' ? (
                      <Mail className="mt-0.5 h-5 w-5 text-primary" />
                    ) : channel.label === 'Phone' ? (
                      <Phone className="mt-0.5 h-5 w-5 text-primary" />
                    ) : (
                      <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                    )}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {channel.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-foreground">{channel.value}</p>
                    </div>
                  </>
                )

                if (channel.href) {
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
                    >
                      {content}
                    </a>
                  )
                }

                return (
                  <div
                    key={channel.label}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    {content}
                  </div>
                )
              })}
            </div>
          ) : null}

          {socialCards.length > 0 ? (
            <div>
              <p className="mb-3 text-sm font-semibold text-foreground">Social connections</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {socialCards.map(({ id, label, icon: Icon, url }) => (
                  <a
                    key={id}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center transition-colors hover:border-primary/30"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </aside>

        <div className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <h3 className="text-lg font-bold text-foreground">Send a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill out the form below and I will get back to you within 48 hours.
            </p>

            {submitStatus === 'success' ? (
              <div
                role="status"
                className="mt-6 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400"
              >
                Thank you for reaching out! Your message has been sent directly and saved to our records.
              </div>
            ) : submitStatus === 'error' ? (
              <div
                role="alert"
                className="mt-6 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                {errorMessage || 'Failed to send your message. Please try again or reach out via email.'}
              </div>
            ) : null}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  className={inputClass('name')}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {touched.name && errors.name ? (
                  <p id="name-error" className="mt-1.5 text-xs text-destructive" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  className={inputClass('email')}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {touched.email && errors.email ? (
                  <p id="email-error" className="mt-1.5 text-xs text-destructive" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  className={inputClass('subject')}
                  aria-invalid={Boolean(touched.subject && errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {touched.subject && errors.subject ? (
                  <p id="subject-error" className="mt-1.5 text-xs text-destructive" role="alert">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  className={`${inputClass('message')} resize-y`}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {touched.message && errors.message ? (
                  <p id="message-error" className="mt-1.5 text-xs text-destructive" role="alert">
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitStatus === 'submitting'}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitStatus === 'submitting' ? (
                'Sending…'
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
