import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { getStrapiMediaThumbnailUrl } from '../../lib/mediaUtils'
import { useProfile } from '../../lib/useProfile'
import { ThemeToggle } from './ThemeToggle'

type NavLink =
  | { to: '/'; label: string; exact: true }
  | { to: '/about'; label: string; exact: false }
  | { to: '/projects'; label: string; exact: false; search: { category: 'all' } }
  | { to: '/research'; label: string; exact: false }
  | { to: '/blog'; label: string; exact: false; search: { category: 'all' } }
  | { to: '/experience'; label: string; exact: false }
  | { to: '/contact'; label: string; exact: false }

const navLinks: NavLink[] = [
  { to: '/', label: 'Home', exact: true },
  { to: '/about', label: 'About', exact: false },
  { to: '/projects', label: 'Projects', exact: false, search: { category: 'all' } },
  { to: '/research', label: 'Research and Academia', exact: false },
  { to: '/blog', label: 'Blog', exact: false, search: { category: 'all' } },
  { to: '/experience', label: 'Experience', exact: false },
  { to: '/contact', label: 'Contact', exact: false },
]

function navLinkProps(link: NavLink) {
  if (link.to === '/projects' || link.to === '/blog') {
    return { to: link.to, search: link.search }
  }
  return { to: link.to }
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const profile = useProfile()
  const fullName = profile?.fullName ?? 'Anil Kumar Panjiyar'
  const initials = fullName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  const thumbnailUrl = getStrapiMediaThumbnailUrl(profile?.profileImage)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt={fullName}
              className="h-9 w-9 rounded-lg object-cover ring-2 ring-primary/20 transition-transform group-hover:scale-105"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground transition-transform group-hover:scale-105">
              {initials}
            </span>
          )}
          <span className="hidden font-semibold text-foreground sm:inline">{fullName}</span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              {...navLinkProps(link)}
              activeOptions={{ exact: 'exact' in link ? link.exact : false }}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground xl:px-3"
              activeProps={{
                className:
                  'rounded-md px-2.5 py-2 text-sm font-medium text-primary bg-primary/10 transition-colors xl:px-3',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <ThemeToggle />
          <Link
            to="/contact"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get in Touch
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground xl:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          className="border-t border-border/60 bg-background px-4 py-4 xl:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  {...navLinkProps(link)}
                  activeOptions={{ exact: 'exact' in link ? link.exact : false }}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  activeProps={{
                    className:
                      'block rounded-md px-3 py-2.5 text-base font-medium text-primary bg-primary/10',
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="flex justify-center pt-2">
              <ThemeToggle />
            </li>
            <li className="pt-2">
              <Link
                to="/contact"
                className="block rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                onClick={() => setMobileOpen(false)}
              >
                Get in Touch
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
