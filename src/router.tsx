import { RootRoute, Router } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'

const rootRoute = new RootRoute({
  component: () => (
    <div>
      <h1>Aditya Kashyap Portfolio</h1>
      {/* App content will go here */}
    </div>
  ),
})

const routeTree = rootRoute.addChildren([])

export const router = new Router({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
