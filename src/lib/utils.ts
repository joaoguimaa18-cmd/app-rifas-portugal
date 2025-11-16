import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR'
  }).format(amount)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('pt-PT').format(num)
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  // Portuguese phone number validation
  const phoneRegex = /^(\+351|351)?[0-9]{9}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

export function formatTimeLeft(timeLeft: { days: number; hours: number; minutes: number; seconds: number }): string {
  const { days, hours, minutes, seconds } = timeLeft
  
  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`
  } else if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`
  } else if (minutes > 0) {
    return `${minutes}m ${seconds}s`
  } else {
    return `${seconds}s`
  }
}

export function calculateProgress(current: number, total: number): number {
  return Math.min((current / total) * 100, 100)
}