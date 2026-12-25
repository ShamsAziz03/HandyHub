import { useState, type FormEvent } from 'react'
import type { BookingActionResult, CreateBookingInput } from '../types'

interface BookingFormProps {
  customerId: string
  defaultCustomerName: string
  providerId: string
  providerName: string
  service: string
  area: string
  onSubmitBooking: (input: CreateBookingInput) => BookingActionResult
  onCheckConflict: (
    providerId: string,
    appointmentTime: Date,
  ) => { confirmed: boolean; pending: boolean; message?: string }
  onSuccess: (message: string) => void
  onCancelForm: () => void
}

function getDefaultDateTimeLocal(): string {
  const date = new Date(Date.now() + 3 * 60 * 60 * 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function BookingForm({
  customerId,
  defaultCustomerName,
  providerId,
  providerName,
  service,
  area,
  onSubmitBooking,
  onCheckConflict,
  onSuccess,
  onCancelForm,
}: BookingFormProps) {
  const [customerName, setCustomerName] = useState(defaultCustomerName)
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [problemDescription, setProblemDescription] = useState('')
  const [appointmentTimeStr, setAppointmentTimeStr] = useState(getDefaultDateTimeLocal)

  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [warningMessage, setWarningMessage] = useState<string | null>(null)

  const handleTimeChange = (value: string) => {
    setAppointmentTimeStr(value)
    setErrorMessage(null)
    setWarningMessage(null)

    if (!value) return
    const parsed = new Date(value)
    if (Number.isNaN(parsed.getTime())) return

    const conflict = onCheckConflict(providerId, parsed)
    if (conflict.confirmed && conflict.message) {
      setErrorMessage(conflict.message)
    } else if (conflict.pending && conflict.message) {
      setWarningMessage(conflict.message)
    }
  }

  const submitRequest = (allowPendingOverlap: boolean) => {
    const result = onSubmitBooking({
      customerId,
      providerId,
      providerName,
      service,
      area,
      customerName,
      customerPhone,
      customerAddress,
      problemDescription,
      appointmentTime: appointmentTimeStr ? new Date(appointmentTimeStr) : null,
      allowPendingOverlap,
    })

    if (result.ok) {
      setErrorMessage(null)
      setWarningMessage(null)
      onSuccess(result.message)
      return
    }

    if (result.warning) {
      setErrorMessage(null)
      setWarningMessage(result.warning)
      return
    }

    setWarningMessage(null)
    setErrorMessage(result.message)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    submitRequest(false)
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Book {providerName}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {service} in {area}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancelForm}
          className="text-sm font-medium text-slate-500 hover:text-slate-800"
        >
          Back to search
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Your Name</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="2 to 50 characters"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Phone Number</label>
            <input
              type="text"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="05XXXXXXXX"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Address</label>
            <input
              type="text"
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              placeholder="e.g. 10 Main St"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Appointment Time</label>
            <input
              type="datetime-local"
              value={appointmentTimeStr}
              onChange={(e) => handleTimeChange(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Problem Description</label>
          <textarea
            rows={3}
            value={problemDescription}
            onChange={(e) => setProblemDescription(e.target.value)}
            placeholder="Describe what needs to be fixed..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {errorMessage && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {warningMessage && (
          <div className="space-y-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <p>{warningMessage}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => submitRequest(true)}
                className="rounded-md bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
              >
                Keep Time &amp; Send Request
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancelForm}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Send Booking Request
          </button>
        </div>
      </form>
    </div>
  )
}
