import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '../../../shared/types'
import * as authService from '../services/authService'
import type { AuthContextValue, LoginCredentials } from '../types'

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => authService.getCurrentUser())

  const login = (credentials: LoginCredentials): User => {
    const loggedIn = authService.login(credentials)
    setUser(loggedIn)
    return loggedIn
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
