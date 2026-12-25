import { readStorage, writeStorage } from '../../../shared/utils/storage'
import { BOOKING_MESSAGES } from '../messages'
import type { Booking, BookingActionResult, CreateBookingInput } from '../types'

export const BOOKINGS_KEY = 'handyhub_bookings'

const ONE_HOUR_MS = 60 * 60 * 1000
const TWO_HOURS_MS = 2 * ONE_HOUR_MS
const TWENTY_FOUR_HOURS_MS = 24 * ONE_HOUR_MS

interface StoredBooking {
  id: string
  customerId: string
  providerId: string
  providerName: string
  service: string
  area: string
  customerName: string
  customerPhone: string
  customerAddress: string
  problemDescription: string
  appointmentTime: string
  status: Booking['status']
  statusMessage?: string
  createdAt: string
  updatedAt: string
}

function reviveBooking(raw: StoredBooking): Booking {
  return {
    ...raw,
    appointmentTime: new Date(raw.appointmentTime),
    createdAt: new Date(raw.createdAt),
    updatedAt: new Date(raw.updatedAt),
  }
}

function serializeBookings(bookings: Booking[]): StoredBooking[] {
  return bookings.map((b) => ({
    ...b,
    appointmentTime: b.appointmentTime.toISOString(),
    createdAt: b.createdAt.toISOString(),
    updatedAt: b.updatedAt.toISOString(),
  }))
}

function readBookingsRaw(): Booking[] {
  const stored = readStorage<StoredBooking[]>(BOOKINGS_KEY, [])
  return stored.map(reviveBooking)
}

function saveBookings(bookings: Booking[]): void {
  writeStorage(BOOKINGS_KEY, serializeBookings(bookings))
}

function isSameTimeSlot(a: Date, b: Date): boolean {
  return Math.floor(a.getTime() / 60000) === Math.floor(b.getTime() / 60000)
}

/**
 * R4: If the provider does not accept the request by 1 hour before the appointment,
 * it is cancelled with M5 so the customer can book another provider.
 */
export function expirePendingBookings(now: Date = new Date()): Booking[] {
  const bookings = readBookingsRaw()
  let changed = false

  const updated = bookings.map((booking) => {
    if (
      booking.status === 'pending' &&
      booking.appointmentTime.getTime() - now.getTime() <= ONE_HOUR_MS
    ) {
      changed = true
      return {
        ...booking,
        status: 'cancelled' as const,
        statusMessage: BOOKING_MESSAGES.M5,
        updatedAt: now,
      }
    }
    return booking
  })

  if (changed) {
    saveBookings(updated)
  }

  return updated
}

export function getAllBookings(now: Date = new Date()): Booking[] {
  // R4: Check expiry every time bookings are read
  return expirePendingBookings(now)
}

export function getCustomerBookings(customerId: string, now: Date = new Date()): Booking[] {
  return getAllBookings(now).filter((b) => b.customerId === customerId)
}

export function getProviderBookings(providerId: string, now: Date = new Date()): Booking[] {
  return getAllBookings(now).filter((b) => b.providerId === providerId)
}

/**
 * R5: Check whether a provider already has a confirmed booking (M6)
 * or a pending request (M9) at the chosen appointment time.
 */
export function checkTimeConflict(
  providerId: string,
  appointmentTime: Date,
  now: Date = new Date(),
): { confirmed: boolean; pending: boolean; message?: string } {
  const bookings = getAllBookings(now).filter(
    (b) => b.providerId === providerId && isSameTimeSlot(b.appointmentTime, appointmentTime),
  )

  if (bookings.some((b) => b.status === 'confirmed')) {
    return { confirmed: true, pending: false, message: BOOKING_MESSAGES.M6 }
  }

  if (bookings.some((b) => b.status === 'pending')) {
    return { confirmed: false, pending: true, message: BOOKING_MESSAGES.M9 }
  }

  return { confirmed: false, pending: false }
}

export function createBooking(
  input: CreateBookingInput,
  now: Date = new Date(),
): BookingActionResult {
  const name = input.customerName.trim()
  const phone = input.customerPhone.trim()
  const address = input.customerAddress.trim()
  const problem = input.problemDescription.trim()

  const parsedTime =
    input.appointmentTime instanceof Date
      ? input.appointmentTime
      : input.appointmentTime
        ? new Date(input.appointmentTime)
        : null

  // R2: A customer must provide name, phone, address and a problem description (and time).
  if (!name || !phone || !address || !problem || !parsedTime || Number.isNaN(parsedTime.getTime())) {
    return { ok: false, message: BOOKING_MESSAGES.M3 }
  }

  // R9: The name must be 2 to 50 characters.
  if (name.length < 2 || name.length > 50) {
    return { ok: false, message: BOOKING_MESSAGES.M10 }
  }

  // R10: The phone number must be 10 digits, start with 05, and contain digits only.
  if (!/^05\d{8}$/.test(phone)) {
    return { ok: false, message: BOOKING_MESSAGES.M11 }
  }

  // R3: The appointment must be at least 2 hours after the request is sent.
  if (parsedTime.getTime() - now.getTime() < TWO_HOURS_MS) {
    return { ok: false, message: BOOKING_MESSAGES.M4 }
  }

  const conflict = checkTimeConflict(input.providerId, parsedTime, now)

  // R5 (AC11): Provider already has a confirmed booking at that time -> reject with M6.
  if (conflict.confirmed) {
    return { ok: false, message: BOOKING_MESSAGES.M6 }
  }

  // R5 (AC10): Provider already has a pending request at that time -> warn with M9 unless confirmed.
  if (conflict.pending && !input.allowPendingOverlap) {
    return {
      ok: false,
      message: BOOKING_MESSAGES.M9,
      warning: BOOKING_MESSAGES.M9,
    }
  }

  // R1: A booking is confirmed only after the provider accepts it (starts as pending).
  const newBooking: Booking = {
    id: `booking-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    customerId: input.customerId,
    providerId: input.providerId,
    providerName: input.providerName,
    service: input.service,
    area: input.area,
    customerName: name,
    customerPhone: phone,
    customerAddress: address,
    problemDescription: problem,
    appointmentTime: parsedTime,
    status: 'pending',
    statusMessage: BOOKING_MESSAGES.M1,
    createdAt: now,
    updatedAt: now,
  }

  const bookings = getAllBookings(now)
  saveBookings([...bookings, newBooking])

  return {
    ok: true,
    message: BOOKING_MESSAGES.M1,
    warning: conflict.pending ? BOOKING_MESSAGES.M9 : undefined,
    booking: newBooking,
  }
}

export function acceptBooking(
  bookingId: string,
  now: Date = new Date(),
): BookingActionResult {
  // R4: Check expiry before provider accepts.
  const bookings = expirePendingBookings(now)
  const target = bookings.find((b) => b.id === bookingId)

  if (!target) {
    return { ok: false, message: BOOKING_MESSAGES.M6 }
  }

  // R4: If expired during the check above, return M5.
  if (target.status === 'cancelled' && target.statusMessage === BOOKING_MESSAGES.M5) {
    return { ok: false, message: BOOKING_MESSAGES.M5, booking: target }
  }

  if (target.status !== 'pending') {
    return { ok: false, message: BOOKING_MESSAGES.M6, booking: target }
  }

  let acceptedBooking: Booking | undefined

  const updated = bookings.map((b) => {
    if (b.id === bookingId) {
      // R1: Confirmed only after provider accepts it.
      acceptedBooking = {
        ...b,
        status: 'confirmed',
        statusMessage: BOOKING_MESSAGES.M2,
        updatedAt: now,
      }
      return acceptedBooking
    }

    // R6: When the provider accepts one request, other pending requests for that time are closed with M6.
    if (
      b.providerId === target.providerId &&
      b.status === 'pending' &&
      isSameTimeSlot(b.appointmentTime, target.appointmentTime)
    ) {
      return {
        ...b,
        status: 'closed' as const,
        statusMessage: BOOKING_MESSAGES.M6,
        updatedAt: now,
      }
    }

    return b
  })

  saveBookings(updated)

  return {
    ok: true,
    message: BOOKING_MESSAGES.M2,
    booking: acceptedBooking,
  }
}

export function cancelBooking(
  bookingId: string,
  now: Date = new Date(),
): BookingActionResult {
  const bookings = expirePendingBookings(now)
  const target = bookings.find((b) => b.id === bookingId)

  if (!target) {
    return { ok: false, message: BOOKING_MESSAGES.M7 }
  }

  // If already auto-cancelled by R4, return its status message (M5).
  if (target.status === 'cancelled') {
    return {
      ok: false,
      message: target.statusMessage ?? BOOKING_MESSAGES.M7,
      booking: target,
    }
  }

  // R7: A customer can cancel a pending request at any time.
  if (target.status === 'pending') {
    const cancelled: Booking = {
      ...target,
      status: 'cancelled',
      statusMessage: BOOKING_MESSAGES.M7,
      updatedAt: now,
    }
    saveBookings(bookings.map((b) => (b.id === bookingId ? cancelled : b)))
    return { ok: true, message: BOOKING_MESSAGES.M7, booking: cancelled }
  }

  // R8: A customer can cancel a confirmed booking up to 24 hours before the appointment.
  if (target.status === 'confirmed') {
    const msUntilAppointment = target.appointmentTime.getTime() - now.getTime()
    if (msUntilAppointment < TWENTY_FOUR_HOURS_MS) {
      return {
        ok: false,
        message: BOOKING_MESSAGES.M8,
        booking: target,
      }
    }

    const cancelled: Booking = {
      ...target,
      status: 'cancelled',
      statusMessage: BOOKING_MESSAGES.M7,
      updatedAt: now,
    }
    saveBookings(bookings.map((b) => (b.id === bookingId ? cancelled : b)))
    return { ok: true, message: BOOKING_MESSAGES.M7, booking: cancelled }
  }

  return { ok: false, message: target.statusMessage ?? BOOKING_MESSAGES.M6, booking: target }
}
