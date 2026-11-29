import { defineStore } from 'pinia'
import type { CountryCode } from 'libphonenumber-js'
import { DEFAULT_COUNTRY } from '@/lib/countries'

export type ContactMethod = 'email' | 'phone' | 'whatsapp'
export type AccommodationPreference = 'no-preference' | 'hotel' | 'apartment'

export interface InquiryDetails {
  fullName: string
  email: string
  phoneCountry: CountryCode
  phone: string
  country: CountryCode
  contactMethod: ContactMethod
  preferredArrival: string
  preferredDeparture: string
  travelers: string
  accommodationPreference: AccommodationPreference
}

const STORAGE_KEY = 'smilecroatia-inquiry-v2'
const LEGACY_STORAGE_KEY = 'smilecroatia-inquiry'

function emptyDetails(): InquiryDetails {
  return {
    fullName: '',
    email: '',
    phoneCountry: DEFAULT_COUNTRY,
    phone: '',
    country: DEFAULT_COUNTRY,
    contactMethod: 'email',
    preferredArrival: '',
    preferredDeparture: '',
    travelers: '1',
    accommodationPreference: 'no-preference',
  }
}

// Start a clean session after the form was changed to stop accepting health details and files.
// In particular, do not migrate old free-text messages or dental records from the legacy form.
function loadSaved(): { details: InquiryDetails; detailsComplete: boolean } {
  try {
    sessionStorage.removeItem(LEGACY_STORAGE_KEY)
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as { details?: Partial<InquiryDetails>; detailsComplete?: boolean }
      const details = saved.details ?? {}
      const defaults = emptyDetails()
      return {
        details: {
          ...defaults,
          fullName: typeof details.fullName === 'string' ? details.fullName : defaults.fullName,
          email: typeof details.email === 'string' ? details.email : defaults.email,
          phoneCountry: typeof details.phoneCountry === 'string' ? details.phoneCountry as CountryCode : defaults.phoneCountry,
          phone: typeof details.phone === 'string' ? details.phone : defaults.phone,
          country: typeof details.country === 'string' ? details.country as CountryCode : defaults.country,
          contactMethod: details.contactMethod === 'phone' || details.contactMethod === 'whatsapp' ? details.contactMethod : 'email',
          preferredArrival: typeof details.preferredArrival === 'string' ? details.preferredArrival : defaults.preferredArrival,
          preferredDeparture: typeof details.preferredDeparture === 'string' ? details.preferredDeparture : defaults.preferredDeparture,
          travelers: ['1', '2', '3', '4+'].includes(String(details.travelers)) ? String(details.travelers) : defaults.travelers,
          accommodationPreference: details.accommodationPreference === 'hotel' || details.accommodationPreference === 'apartment'
            ? details.accommodationPreference
            : 'no-preference',
        },
        detailsComplete: saved.detailsComplete === true,
      }
    }
  } catch {
    // Storage may be unavailable or contain invalid data; start with a clean form.
  }
  return { details: emptyDetails(), detailsComplete: false }
}

export const useInquiryStore = defineStore('inquiry', {
  state: () => ({
    ...loadSaved(),
    submittedName: '',
  }),
  getters: {
    firstName: (state) => state.submittedName.split(' ')[0] ?? '',
  },
  actions: {
    persist() {
      try {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ details: this.details, detailsComplete: this.detailsComplete }),
        )
      } catch {
        // Persistence is a convenience and must not block an inquiry.
      }
    },
    markSubmitted() {
      this.submittedName = this.details.fullName.trim()
      this.details = emptyDetails()
      this.detailsComplete = false
      try {
        sessionStorage.removeItem(STORAGE_KEY)
        sessionStorage.removeItem(LEGACY_STORAGE_KEY)
      } catch {
        // Ignore storage cleanup failures.
      }
    },
  },
})
