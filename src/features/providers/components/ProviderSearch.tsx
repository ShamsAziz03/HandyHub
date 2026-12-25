import { useState } from 'react'
import { AREAS, SERVICES } from '../../../shared/types'
import { useProviders } from '../hooks/useProviders'
import type { Provider } from '../types'

interface ProviderSearchProps {
  onSelectProvider: (provider: Provider, service: string, area: string) => void
}

export function ProviderSearch({ onSelectProvider }: ProviderSearchProps) {
  const [service, setService] = useState<string>(SERVICES[0])
  const [area, setArea] = useState<string>(AREAS[0])

  const providers = useProviders(service, area)

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Find a Service Provider</h2>
        <p className="mt-1 text-sm text-slate-600">
          Choose a service and an area to see available providers.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Service</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Area</label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Available Providers ({providers.length})
        </h3>

        {providers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No providers offer {service} in {area} yet.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {providers.map((provider) => (
              <div
                key={provider.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <h4 className="text-base font-semibold text-slate-900">{provider.name}</h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {provider.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Areas: {provider.areas.join(', ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProvider(provider, service, area)}
                  className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Book {provider.name}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
