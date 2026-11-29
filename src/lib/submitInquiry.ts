import type { InquiryDetails } from '@/stores/inquiry'
import { countries } from '@/lib/countries'

export interface InquiryPayload {
  details: InquiryDetails
}

function countryName(code: string): string {
  return countries.find((c) => c.code === code)?.name ?? code
}

/**
 * Sends contact and travel-planning details only.
 * Clinical records and health information are deliberately not accepted by this endpoint.
 */
export async function submitInquiry({ details }: InquiryPayload): Promise<void> {
  const dial = countries.find((c) => c.code === details.phoneCountry)?.dialCode ?? ''
  const payload = {
    name: details.fullName,
    email: details.email,
    phone: `${dial} ${details.phone}`.trim(),
    country: countryName(details.country),
    preferred_contact: details.contactMethod,
    preferred_arrival: details.preferredArrival,
    preferred_departure: details.preferredDeparture,
    travelers: details.travelers,
    accommodation_preference: details.accommodationPreference,
  }

  const response = await fetch('/api/inquiry', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const result: unknown = await response.json().catch(() => null)
  if (!response.ok || typeof result !== 'object' || result === null || !('success' in result) || result.success !== true) {
    const message = typeof result === 'object' && result !== null && 'error' in result && typeof result.error === 'string'
      ? result.error
      : 'Sorry, we could not send your inquiry. Please try again later.'
    throw new Error(message)
  }
}
