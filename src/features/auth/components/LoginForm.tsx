import { useState, type FormEvent } from 'react'
import { AREAS, SERVICES, type UserRole } from '../../../shared/types'
import { useAuth } from '../hooks/useAuth'

interface LoginFormProps {
  onSuccess?: (role: UserRole) => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login } = useAuth()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('customer')
  const [services, setServices] = useState<string[]>([])
  const [areas, setAreas] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  const toggleItem = (list: string[], item: string, setter: (v: string[]) => void) => {
    if (list.includes(item)) {
      setter(list.filter((i) => i !== item))
    } else {
      setter([...list, item])
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (role === 'provider' && (services.length === 0 || areas.length === 0)) {
      setError('Please select at least one service and one area.')
      return
    }
    setError(null)
    login({
      name: name.trim(),
      password,
      role,
      services: role === 'provider' ? services : undefined,
      areas: role === 'provider' ? areas : undefined,
    })
    onSuccess?.(role)
  }

  const quickLoginCustomer = () => {
    login({ name: 'John Smith', password: 'demo', role: 'customer' })
    onSuccess?.('customer')
  }

  const quickLoginProvider = (providerName: string, provServices: string[], provAreas: string[]) => {
    login({
      name: providerName,
      password: 'demo',
      role: 'provider',
      services: provServices,
      areas: provAreas,
    })
    onSuccess?.('provider')
  }

  return (
    <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Demo Login</h1>
      <p className="mt-1 text-sm text-slate-600">
        Sign in as a customer or service provider. Data stays in your browser.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. John Smith"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Password <span className="text-xs text-slate-400">(demo — any value)</span>
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Role</label>
          <div className="mt-1 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                role === 'customer'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => setRole('provider')}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                role === 'provider'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Provider
            </button>
          </div>
        </div>

        {role === 'provider' && (
          <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div>
              <span className="block text-sm font-medium text-slate-700">Services you offer</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {SERVICES.map((svc) => (
                  <label
                    key={svc}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition ${
                      services.includes(svc)
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={services.includes(svc)}
                      onChange={() => toggleItem(services, svc, setServices)}
                      className="sr-only"
                    />
                    {svc}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-700">Areas you cover</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {AREAS.map((area) => (
                  <label
                    key={area}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition ${
                      areas.includes(area)
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={areas.includes(area)}
                      onChange={() => toggleItem(areas, area, setAreas)}
                      className="sr-only"
                    />
                    {area}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Sign In
        </button>
      </form>

      <div className="mt-6 border-t border-slate-200 pt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Quick Demo Accounts
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={quickLoginCustomer}
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Customer: John Smith
          </button>
          <button
            type="button"
            onClick={() =>
              quickLoginProvider('Ahmad Khalil', ['Plumbing', 'AC maintenance'], ['Nablus', 'Jenin'])
            }
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Provider: Ahmad Khalil
          </button>
          <button
            type="button"
            onClick={() =>
              quickLoginProvider('Sara Mansour', ['Electrical', 'Cleaning'], ['Nablus', 'Tulkarm'])
            }
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Provider: Sara Mansour
          </button>
        </div>
      </div>
    </div>
  )
}
