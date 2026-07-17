import { createRootRoute, Outlet } from '@tanstack/react-router'
import NavBar from './-components/Header'
import Footer from './-components/Footer'

export const Route = createRootRoute({
  component: () => (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  ),
})