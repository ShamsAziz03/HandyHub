import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { AuthProvider } from '../features/auth'
import { seedProvidersIfNeeded } from '../features/providers'
import { router } from './router'

export function App() {
  useEffect(() => {
    seedProvidersIfNeeded()
  }, [])

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
