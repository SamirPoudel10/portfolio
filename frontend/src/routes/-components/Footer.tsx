import type { ComponentType } from 'react'
import { Link } from '@tanstack/react-router'
import { Globe, MapPin } from 'lucide-react'
import {
  FaFacebook,
  FaGithub,
  FaGoogleScholar,
  FaInstagram,
  FaLinkedin,
  FaResearchgate,
  FaXTwitter,
} from 'react-icons/fa6'
import { formatProfileLocation } from '../../lib/locationUtils'
import { useProfile } from '../../lib/useProfile'

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaXTwitter,
  x: FaXTwitter,
  'google-scholar': FaGoogleScholar,
  googlescholar: FaGoogleScholar,
  researchgate: FaResearchgate,
  instagram: FaInstagram,
  facebook: FaFacebook,
}

function getSocialIcon(platform: string): ComponentType<{ className?: string }> {
  const normalized = platform.trim().toLowerCase()
  if (normalized.includes('twitter') || normalized === 'x') return FaXTwitter
  if (normalized.includes('scholar')) return FaGoogleScholar
  if (normalized.includes('researchgate')) return FaResearchgate
  if (normalized.includes('linkedin')) return FaLinkedin
  if (normalized.includes('github')) return FaGithub
  if (normalized.includes('instagram')) return FaInstagram
  if (normalized.includes('facebook')) return FaFacebook
  return socialIcons[normalized] ?? Globe
}

export function Footer() {
  const year = new Date().getFullYear()
  const profile = useProfile()
  const fullName = profile?.fullName ?? 'Anil Kumar Panjiyar'
  const title = profile?.title ?? ''
  const email = profile?.email ?? ''
  const socialLinks = profile?.socialLinks ?? []
  const locationLabel = formatProfileLocation(profile?.location)

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="text-lg font-bold text-foreground">{fullName}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{title}</p>
            {locationLabel ? (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                {locationLabel}
              </p>
            ) : null}
          </div>

          <nav aria-label="Footer navigation" className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Navigate</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/about" className="transition-colors hover:text-primary">
                  About
                </Link>
              </li>
              <li>
                <Link to="/projects" search={{ category: 'all' }} className="transition-colors hover:text-primary">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/experience" className="transition-colors hover:text-primary">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/blog" search={{ category: 'all' }} className="transition-colors hover:text-primary">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Academic navigation" className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Research and Academia</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/research" className="transition-colors hover:text-primary">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/publications" search={{ type: 'all' }} className="transition-colors hover:text-primary">
                  Publications
                </Link>
              </li>
              <li>
                <Link to="/courses" className="transition-colors hover:text-primary">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/supervision" className="transition-colors hover:text-primary">
                  Supervision
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Connect</p>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((link) => {
                if (!link.url) return null
                const Icon = getSocialIcon(link.platform)

                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    title={link.platform}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
            {email ? (
              <a
                href={`mailto:${email}`}
                className="block text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {email}
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {year} {fullName}. All rights reserved.</p>
          <p>Built with React, TanStack Router & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
