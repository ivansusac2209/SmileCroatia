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

export const useInquiryStore = defineStore('inquiry', {
  state: () => ({
    details: emptyDetails(),
    detailsComplete: false,
    submittedName: '',
  }),
  getters: {
    firstName: (state) => state.submittedName.split(' ')[0] ?? '',
  },
  actions: {
    markSubmitted() {
      this.submittedName = this.details.fullName.trim()
      this.details = emptyDetails()
      this.detailsComplete = false
    },
  },
})
