import { useState } from 'react'
import { createBrowserRouter, Navigate, useNavigate } from 'react-router-dom'
import { LoginForm, useAuth } from '../features/auth'
import {
  BookingForm,
  CustomerBookingsList,
  ProviderBookingsList,
  useBookings,
} from '../features/bookings'
import { ProviderSearch, type Provider } from '../features/providers'
import { MainLayout } from './layout/MainLayout'

function HomeRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={user.role === 'provider' ? '/provider' : '/customer'} replace />
}

function LoginPage() {
  const navigate = useNavigate()
  return (
    <LoginForm
      onSuccess={(role) => {
        navigate(role === 'provider' ? '/provider' : '/customer')
      }}
    />
  )
}

function CustomerPage() {
  const { user } = useAuth()
  const [selected, setSelected] = useState<{
    provider: Provider
    service: string
    area: string
  } | null>(null)
  const [successBanner, setSuccessBanner] = useState<string | null>(null)

  const { bookings, createBooking, cancelBooking, checkTimeConflict } = useBookings(
    user?.id,
    user?.role,
  )

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'customer') return <Navigate to="/provider" replace />

  return (
    <div className="space-y-8">
      {successBanner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {successBanner}
        </div>
      )}

      {selected ? (
        <BookingForm
          customerId={user.id}
          defaultCustomerName={user.name}
          providerId={selected.provider.id}
          providerName={selected.provider.name}
          service={selected.service}
          area={selected.area}
          onSubmitBooking={createBooking}
          onCheckConflict={checkTimeConflict}
          onSuccess={(message) => {
            setSuccessBanner(message)
            setSelected(null)
          }}
          onCancelForm={() => setSelected(null)}
        />
      ) : (
        <ProviderSearch
          onSelectProvider={(provider, service, area) => {
            setSuccessBanner(null)
            setSelected({ provider, service, area })
          }}
        />
      )}

      <CustomerBookingsList bookings={bookings} onCancelBooking={cancelBooking} />
    </div>
  )
}

function ProviderPage() {
  const { user } = useAuth()
  const { bookings, acceptBooking } = useBookings(user?.id, user?.role)

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'provider') return <Navigate to="/customer" replace />

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Provider Profile: {user.name}</h1>
        <p className="mt-1 text-sm text-slate-600">
          Services: {(user.services ?? []).join(', ') || 'None'} • Areas:{' '}
          {(user.areas ?? []).join(', ') || 'None'}
        </p>
      </div>

      <ProviderBookingsList bookings={bookings} onAcceptBooking={acceptBooking} />
    </div>
  )
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomeRedirect /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'customer', element: <CustomerPage /> },
      { path: 'provider', element: <ProviderPage /> },
    ],
  },
])
