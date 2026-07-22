import { useEffect } from 'react'
import { createRootRoute, Outlet, ScrollRestoration, useLoaderData } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { getStrapiMediaThumbnailUrl } from '../lib/mediaUtils'
import { ProfileService } from '../lib/services'
import { ThemeProvider } from '../lib/ThemeProvider'
import { Footer } from './-components/Footer'
import { Header } from './-components/Header'

export const Route = createRootRoute({
  loader: () => ProfileService.getProfile(),
  component: RootLayout,
})

function RootLayout() {
  const profile = useLoaderData({ from: '__root__' })

  useEffect(() => {
    const fullName = profile?.fullName ?? 'Anil Kumar Panjiyar'
    const title = profile?.title
    document.title = title ? `${fullName} - ${title}` : `${fullName} | Portfolio`

    const thumbnailUrl = getStrapiMediaThumbnailUrl(profile?.profileImage)
    if (thumbnailUrl) {
      let iconLink = document.querySelector<HTMLLinkElement>("link[rel~='icon']")
      if (!iconLink) {
        iconLink = document.createElement('link')
        iconLink.rel = 'icon'
        document.head.appendChild(iconLink)
      }
      iconLink.href = thumbnailUrl

      let appleIcon = document.querySelector<HTMLLinkElement>("link[rel='apple-touch-icon']")
      if (appleIcon) {
        appleIcon.href = thumbnailUrl
      }
    }
  }, [profile])

  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <ScrollRestoration />
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        {import.meta.env.DEV ? <TanStackRouterDevtools position="bottom-right" /> : null}
      </div>
    </ThemeProvider>
  )
}
