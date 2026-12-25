import { useMemo } from 'react'
import { searchProviders } from '../services/providerService'
import type { Provider } from '../types'

export function useProviders(service: string, area: string): Provider[] {
  return useMemo(() => searchProviders(service, area), [service, area])
}
