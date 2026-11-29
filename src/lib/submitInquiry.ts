import type { InquiryDetails } from '@/stores/inquiry'
import { countries } from '@/lib/countries'

export interface InquiryPayload {
  details: InquiryDetails
}

function countryName(code: string): string {
  return countries.find((c) => c.code === code)?.name ?? code
}

/**
 * Sends a general contact inquiry only.
 * Health records and travel booking details are intentionally not collected here.
 */
export async function submitInquiry({ details }: InquiryPayload): Promise<void> {
  const dial = countries.find((c) => c.code === details.phoneCountry)?.dialCode ?? ''
  const form = new FormData()
  form.append('name', details.fullName)
  form.append('email', details.email)
  form.append('phone', `${dial} ${details.phone}`.trim())
  form.append('country', countryName(details.country))
  form.append('preferred_contact', details.contactMethod)
  form.append('message', details.message)

  const response = await fetch('/api/inquiry', {
    method: 'POST',
    body: form,
    headers: { Accept: 'application/json' },
  })

  const result: unknown = await response.json().catch(() => null)
  if (!response.ok || typeof result !== 'object' || result === null || !('success' in result) || result.success !== true) {
    const message = typeof result === 'object' && result !== null && 'error' in result && typeof result.error === 'string'
      ? result.error
      : 'Sorry, we could not send your inquiry. Please try again later.'
    throw new Error(message)
  }
}
