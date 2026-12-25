export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'closed'

export interface Booking {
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
  appointmentTime: Date
  status: BookingStatus
  statusMessage?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateBookingInput {
  customerId: string
  providerId: string
  providerName: string
  service: string
  area: string
  customerName: string
  customerPhone: string
  customerAddress: string
  problemDescription: string
  appointmentTime: Date | string | null
  allowPendingOverlap?: boolean
}

export interface BookingActionResult {
  ok: boolean
  message: string
  warning?: string
  booking?: Booking
}
