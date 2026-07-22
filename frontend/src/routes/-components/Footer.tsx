import { Link } from '@tanstack/react-router'
import { MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { formatProfileLocation } from '../../lib/locationUtils'
import { useProfile } from '../../lib/useProfile'

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaXTwitter,
} as const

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
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const platform = link.platform.trim() as keyof typeof socialIcons
                const Icon = socialIcons[platform as 'github' | 'linkedin' | 'twitter']
                if (!Icon) return null

                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
            <a
              href={`mailto:${email}`}
              className="block text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {email}
            </a>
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
