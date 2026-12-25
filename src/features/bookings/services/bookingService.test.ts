import { beforeEach, describe, expect, it } from 'vitest'
import { clearMemoryStorage } from '../../../shared/utils/storage'
import { BOOKING_MESSAGES } from '../messages'
import {
  acceptBooking,
  cancelBooking,
  checkTimeConflict,
  createBooking,
  getAllBookings,
} from './bookingService'

const NOW = new Date('2026-12-28T07:00:00.000Z') // Monday 07:00 UTC
const MONDAY_10AM = new Date('2026-12-28T10:00:00.000Z') // 3 hours after NOW
const SUNDAY_9AM = new Date('2026-12-27T09:00:00.000Z') // 25 hours before MONDAY_10AM
const MONDAY_9AM = new Date('2026-12-28T09:00:00.000Z') // 1 hour before MONDAY_10AM

function makeInput(overrides: Partial<Parameters<typeof createBooking>[0]> = {}) {
  return {
    customerId: 'cust-1',
    providerId: 'provider-ahmad',
    providerName: 'Ahmad Khalil',
    service: 'Plumbing',
    area: 'Nablus',
    customerName: 'John Smith',
    customerPhone: '0590000000',
    customerAddress: '10 Main St',
    problemDescription: 'Leaking tap',
    appointmentTime: MONDAY_10AM,
    ...overrides,
  }
}

describe('Booking Rules (Spec 001)', () => {
  beforeEach(() => {
    clearMemoryStorage()
  })

  it('T1 (AC1): valid request 3 hours from now is pending with M1', () => {
    const result = createBooking(makeInput(), NOW)
    expect(result.ok).toBe(true)
    expect(result.message).toBe(BOOKING_MESSAGES.M1)
    expect(result.booking?.status).toBe('pending')
  })

  it('T2 (AC2): provider accepts pending request -> confirmed with M2', () => {
    const created = createBooking(makeInput(), NOW)
    const bookingId = created.booking!.id

    const accepted = acceptBooking(bookingId, NOW)
    expect(accepted.ok).toBe(true)
    expect(accepted.message).toBe(BOOKING_MESSAGES.M2)
    expect(accepted.booking?.status).toBe('confirmed')
  })

  it('T3 (AC3 - nasty input): empty name is rejected with M3', () => {
    const result = createBooking(makeInput({ customerName: '' }), NOW)
    expect(result.ok).toBe(false)
    expect(result.message).toBe(BOOKING_MESSAGES.M3)
    expect(getAllBookings(NOW)).toHaveLength(0)
  })

  it('T4 (AC4): appointment 1 hour from now is rejected with M4', () => {
    const oneHourAway = new Date(NOW.getTime() + 60 * 60 * 1000)
    const result = createBooking(makeInput({ appointmentTime: oneHourAway }), NOW)
    expect(result.ok).toBe(false)
    expect(result.message).toBe(BOOKING_MESSAGES.M4)
    expect(getAllBookings(NOW)).toHaveLength(0)
  })

  it('T5 (AC5): pending request expires 1 hour before appointment with M5', () => {
    const created = createBooking(makeInput({ appointmentTime: MONDAY_10AM }), NOW)
    expect(created.ok).toBe(true)

    const bookingsAtExpiry = getAllBookings(MONDAY_9AM)
    expect(bookingsAtExpiry).toHaveLength(1)
    expect(bookingsAtExpiry[0].status).toBe('cancelled')
    expect(bookingsAtExpiry[0].statusMessage).toBe(BOOKING_MESSAGES.M5)
  })

  it('T6 (AC6): accepting one pending request closes competing request for same time with M6', () => {
    const reqA = createBooking(makeInput({ customerId: 'cust-a', customerName: 'Customer A' }), NOW)
    const reqB = createBooking(
      makeInput({
        customerId: 'cust-b',
        customerName: 'Customer B',
        allowPendingOverlap: true,
      }),
      NOW,
    )

    expect(reqA.ok).toBe(true)
    expect(reqB.ok).toBe(true)

    const accepted = acceptBooking(reqA.booking!.id, NOW)
    expect(accepted.ok).toBe(true)
    expect(accepted.message).toBe(BOOKING_MESSAGES.M2)

    const all = getAllBookings(NOW)
    const updatedA = all.find((b) => b.id === reqA.booking!.id)!
    const updatedB = all.find((b) => b.id === reqB.booking!.id)!

    expect(updatedA.status).toBe('confirmed')
    expect(updatedA.statusMessage).toBe(BOOKING_MESSAGES.M2)
    expect(updatedB.status).toBe('closed')
    expect(updatedB.statusMessage).toBe(BOOKING_MESSAGES.M6)
  })

  it('T7 (AC7): customer cancels pending request -> cancelled with M7', () => {
    const created = createBooking(makeInput(), NOW)
    const cancelled = cancelBooking(created.booking!.id, NOW)

    expect(cancelled.ok).toBe(true)
    expect(cancelled.message).toBe(BOOKING_MESSAGES.M7)
    expect(cancelled.booking?.status).toBe('cancelled')
  })

  it('T8 (AC8): customer cancels confirmed booking 25 hours before -> cancelled with M7', () => {
    const created = createBooking(makeInput({ appointmentTime: MONDAY_10AM }), SUNDAY_9AM)
    acceptBooking(created.booking!.id, SUNDAY_9AM)

    const cancelled = cancelBooking(created.booking!.id, SUNDAY_9AM)
    expect(cancelled.ok).toBe(true)
    expect(cancelled.message).toBe(BOOKING_MESSAGES.M7)
    expect(cancelled.booking?.status).toBe('cancelled')
  })

  it('T9 (AC9): customer tries to cancel confirmed booking 1 hour before -> stays confirmed with M8', () => {
    const created = createBooking(makeInput({ appointmentTime: MONDAY_10AM }), SUNDAY_9AM)
    acceptBooking(created.booking!.id, SUNDAY_9AM)

    const cancelled = cancelBooking(created.booking!.id, MONDAY_9AM)
    expect(cancelled.ok).toBe(false)
    expect(cancelled.message).toBe(BOOKING_MESSAGES.M8)
    expect(cancelled.booking?.status).toBe('confirmed')
  })

  it('T10 (AC10): choosing a time with existing pending request warns with M9 and allows proceeding', () => {
    createBooking(makeInput({ customerId: 'cust-a', customerName: 'Customer A' }), NOW)

    const conflict = checkTimeConflict('provider-ahmad', MONDAY_10AM, NOW)
    expect(conflict.pending).toBe(true)
    expect(conflict.message).toBe(BOOKING_MESSAGES.M9)

    const unconfirmedAttempt = createBooking(
      makeInput({ customerId: 'cust-b', customerName: 'Customer B' }),
      NOW,
    )
    expect(unconfirmedAttempt.ok).toBe(false)
    expect(unconfirmedAttempt.warning).toBe(BOOKING_MESSAGES.M9)

    const confirmedAttempt = createBooking(
      makeInput({
        customerId: 'cust-b',
        customerName: 'Customer B',
        allowPendingOverlap: true,
      }),
      NOW,
    )
    expect(confirmedAttempt.ok).toBe(true)
    expect(confirmedAttempt.message).toBe(BOOKING_MESSAGES.M1)
  })

  it('T11 (AC11): choosing a time with existing confirmed booking is rejected with M6', () => {
    const reqA = createBooking(makeInput({ customerId: 'cust-a', customerName: 'Customer A' }), NOW)
    acceptBooking(reqA.booking!.id, NOW)

    const reqB = createBooking(
      makeInput({
        customerId: 'cust-b',
        customerName: 'Customer B',
        allowPendingOverlap: true,
      }),
      NOW,
    )
    expect(reqB.ok).toBe(false)
    expect(reqB.message).toBe(BOOKING_MESSAGES.M6)
  })

  it('T12 (AC4 - nasty input): appointment yesterday at 10am is rejected with M4', () => {
    const yesterday10am = new Date('2026-12-27T10:00:00.000Z')
    const result = createBooking(makeInput({ appointmentTime: yesterday10am }), NOW)
    expect(result.ok).toBe(false)
    expect(result.message).toBe(BOOKING_MESSAGES.M4)
  })

  it('T13 (AC12): name with 51 characters is rejected with M10', () => {
    const result = createBooking(makeInput({ customerName: 'A'.repeat(51) }), NOW)
    expect(result.ok).toBe(false)
    expect(result.message).toBe(BOOKING_MESSAGES.M10)
  })

  it('T14 (AC13): invalid phone "!@#$%^&*()" is rejected with M11', () => {
    const result = createBooking(makeInput({ customerPhone: '!@#$%^&*()' }), NOW)
    expect(result.ok).toBe(false)
    expect(result.message).toBe(BOOKING_MESSAGES.M11)
  })
})
