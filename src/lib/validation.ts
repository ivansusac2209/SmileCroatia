import { isValidPhoneNumber, type CountryCode } from 'libphonenumber-js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function required(value: string, label: string): string | null {
  return value.trim() ? null : `${label} is required.`
}

export function email(value: string): string | null {
  if (!value.trim()) return 'Email address is required.'
  return EMAIL_RE.test(value.trim()) ? null : 'Please enter a valid email address.'
}

export function phone(value: string, country: CountryCode): string | null {
  if (!value.trim()) return 'Phone number is required.'
  return isValidPhoneNumber(value, country) ? null : 'Please enter a valid phone number.'
}
