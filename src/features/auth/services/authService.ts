import type { User } from '../../../shared/types'
import { readStorage, removeStorage, writeStorage } from '../../../shared/utils/storage'
import type { LoginCredentials } from '../types'

export const CURRENT_USER_KEY = 'handyhub_current_user'
export const USERS_KEY = 'handyhub_users'

export function getUsers(): User[] {
  return readStorage<User[]>(USERS_KEY, [])
}

export function saveUsers(users: User[]): void {
  writeStorage(USERS_KEY, users)
}

export function getCurrentUser(): User | null {
  return readStorage<User | null>(CURRENT_USER_KEY, null)
}

export function login(credentials: LoginCredentials): User {
  const trimmedName = credentials.name.trim() || 'Demo User'
  const users = getUsers()

  // Reuse existing demo user with same name and role so bookings persist across logins
  const existingIndex = users.findIndex(
    (u) => u.name.toLowerCase() === trimmedName.toLowerCase() && u.role === credentials.role,
  )

  let user: User
  if (existingIndex >= 0) {
    const existing = users[existingIndex]
    user = {
      ...existing,
      name: trimmedName,
      ...(credentials.role === 'provider'
        ? {
            services:
              credentials.services && credentials.services.length > 0
                ? credentials.services
                : existing.services ?? [],
            areas:
              credentials.areas && credentials.areas.length > 0
                ? credentials.areas
                : existing.areas ?? [],
          }
        : {}),
    }
    users[existingIndex] = user
  } else {
    user = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      role: credentials.role,
      ...(credentials.role === 'provider'
        ? {
            services: credentials.services ?? [],
            areas: credentials.areas ?? [],
          }
        : {}),
    }
    users.push(user)
  }

  saveUsers(users)
  writeStorage(CURRENT_USER_KEY, user)
  return user
}

export function logout(): void {
  removeStorage(CURRENT_USER_KEY)
}
