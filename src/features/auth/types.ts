import type { User, UserRole } from '../../shared/types'

export interface LoginCredentials {
  name: string
  password: string
  role: UserRole
  services?: string[]
  areas?: string[]
}

export interface AuthContextValue {
  user: User | null
  login: (credentials: LoginCredentials) => User
  logout: () => void
}
