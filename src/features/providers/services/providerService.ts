import { getUsers, saveUsers } from '../../auth'
import { readStorage, writeStorage } from '../../../shared/utils/storage'
import type { Provider } from '../types'

const SEEDED_KEY = 'handyhub_providers_seeded'

const FAKE_PROVIDERS: Provider[] = [
  {
    id: 'provider-ahmad',
    name: 'Ahmad Khalil',
    role: 'provider',
    services: ['Plumbing', 'AC maintenance'],
    areas: ['Nablus', 'Jenin', 'Tulkarm', 'Tubas'],
  },
  {
    id: 'provider-sara',
    name: 'Sara Mansour',
    role: 'provider',
    services: ['Electrical', 'Cleaning'],
    areas: ['Nablus', 'Tulkarm', 'Jenin', 'Tubas'],
  },
  {
    id: 'provider-tariq',
    name: 'Tariq Nasser',
    role: 'provider',
    services: ['Painting', 'Plumbing'],
    areas: ['Jenin', 'Tubas', 'Nablus'],
  },
  {
    id: 'provider-layla',
    name: 'Layla Haddad',
    role: 'provider',
    services: ['Cleaning', 'Painting'],
    areas: ['Tulkarm', 'Nablus', 'Tubas'],
  },
  {
    id: 'provider-omar',
    name: 'Omar Darwish',
    role: 'provider',
    services: ['AC maintenance', 'Electrical'],
    areas: ['Jenin', 'Nablus', 'Tulkarm', 'Tubas'],
  },
]

export function seedProvidersIfNeeded(): void {
  const alreadySeeded = readStorage<boolean>(SEEDED_KEY, false)
  if (alreadySeeded) return

  const users = getUsers()
  const existingIds = new Set(users.map((u) => u.id))
  const toAdd = FAKE_PROVIDERS.filter((p) => !existingIds.has(p.id))

  if (toAdd.length > 0) {
    saveUsers([...users, ...toAdd])
  }
  writeStorage(SEEDED_KEY, true)
}

export function getAllProviders(): Provider[] {
  seedProvidersIfNeeded()
  return getUsers().filter((u): u is Provider => u.role === 'provider')
}

export function searchProviders(service: string, area: string): Provider[] {
  const providers = getAllProviders()
  return providers.filter((p) => {
    const matchesService = !service || (p.services ?? []).includes(service)
    const matchesArea = !area || (p.areas ?? []).includes(area)
    return matchesService && matchesArea
  })
}

export function getProviderById(id: string): Provider | undefined {
  return getAllProviders().find((p) => p.id === id)
}
