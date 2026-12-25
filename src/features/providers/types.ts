import type { User } from '../../shared/types'

export interface Provider extends User {
  role: 'provider'
  services: string[]
  areas: string[]
}

export interface ProviderSearchFilter {
  service: string
  area: string
}
