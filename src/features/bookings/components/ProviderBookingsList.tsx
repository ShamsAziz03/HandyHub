import { useState } from 'react'
import type { Booking, BookingActionResult } from '../types'

interface ProviderBookingsListProps {
  bookings: Booking[]
  onAcceptBooking: (bookingId: string) => BookingActionResult
}

const STATUS_STYLES: Record<Booking['status'], string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-slate-100 text-slate-700',
  closed: 'bg-rose-100 text-rose-700',
}

export function ProviderBookingsList({ bookings, onAcceptBooking }: ProviderBookingsListProps) {
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const handleAccept = (bookingId: string) => {
    const result = onAcceptBooking(bookingId)
    setFeedback({ ok: result.ok, text: result.message })
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">Incoming Booking Requests</h2>

      {feedback && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            feedback.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
          No booking requests yet.
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-slate-900">
                      {booking.service} — {booking.customerName}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_STYLES[booking.status]}`}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    Area: {booking.area} • Time: {booking.appointmentTime.toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Phone: {booking.customerPhone} • Address: {booking.customerAddress}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    Problem: {booking.problemDescription}
                  </p>
                </div>

                {booking.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => handleAccept(booking.id)}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Accept
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
