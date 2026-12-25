import { useCallback, useEffect, useState } from 'react'
import * as bookingService from '../services/bookingService'
import type { Booking, BookingActionResult, CreateBookingInput } from '../types'

export function useBookings(userId: string | undefined, role: 'customer' | 'provider' | undefined) {
  const [bookings, setBookings] = useState<Booking[]>([])

  const refresh = useCallback(() => {
    if (!userId || !role) {
      setBookings([])
      return
    }
    const list =
      role === 'customer'
        ? bookingService.getCustomerBookings(userId)
        : bookingService.getProviderBookings(userId)
    // Sort newest first
    list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    setBookings(list)
  }, [userId, role])

  useEffect(() => {
    refresh()
    // R4: Re-check expiry every minute while the app is open
    const interval = setInterval(() => {
      refresh()
    }, 60_000)
    return () => clearInterval(interval)
  }, [refresh])

  const createBooking = (input: CreateBookingInput): BookingActionResult => {
    const result = bookingService.createBooking(input)
    refresh()
    return result
  }

  const acceptBooking = (bookingId: string): BookingActionResult => {
    const result = bookingService.acceptBooking(bookingId)
    refresh()
    return result
  }

  const cancelBooking = (bookingId: string): BookingActionResult => {
    const result = bookingService.cancelBooking(bookingId)
    refresh()
    return result
  }

  const checkTimeConflict = (providerId: string, appointmentTime: Date) => {
    return bookingService.checkTimeConflict(providerId, appointmentTime)
  }

  return {
    bookings,
    refresh,
    createBooking,
    acceptBooking,
    cancelBooking,
    checkTimeConflict,
  }
}
