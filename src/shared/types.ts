export type UserRole = 'customer' | 'provider'

export interface User {
  id: string
  name: string
  role: UserRole
  services?: string[] // only for providers
  areas?: string[] // only for providers
}

export const SERVICES = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Painting',
  'AC maintenance',
] as const

export const AREAS = ['Jenin', 'Nablus', 'Tulkarm', 'Tubas'] as const

export type ServiceType = (typeof SERVICES)[number]
export type AreaType = (typeof AREAS)[number]
