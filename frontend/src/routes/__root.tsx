import { createRootRoute, Outlet, ScrollRestoration } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { ProfileService } from '../lib/services'
import { ThemeProvider } from '../lib/ThemeProvider'
import { Footer } from './-components/Footer'
import { Header } from './-components/Header'

export const Route = createRootRoute({
  loader: () => ProfileService.getProfile(),
  component: RootLayout,
})

function RootLayout() {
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
