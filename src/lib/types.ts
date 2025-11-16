export interface TicketPurchase {
  name: string
  email: string
  phone: string
  quantity: number
  paymentMethod: string
}

export interface PaymentMethod {
  id: string
  name: string
  icon: string
  description?: string
}

export interface RaffleStats {
  ticketsSold: number
  totalTickets: number
  ticketPrice: number
  prizeValue: number
}

export interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export interface Prize {
  id: string
  name: string
  description: string
  value: number
  image?: string
}