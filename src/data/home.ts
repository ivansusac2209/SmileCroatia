import type { Component } from 'vue'
import { ShieldCheck, ClipboardCheck, UserRound, Plane, Building2, CarFront } from 'lucide-vue-next'

export interface IconText {
  icon: Component
  title: string
  text?: string
}

export const trustBadges: IconText[] = [
  { icon: ShieldCheck, title: 'Care from selected clinics' },
  { icon: ClipboardCheck, title: 'Individual treatment plans' },
  { icon: UserRound, title: 'Personalized support' },
  { icon: Plane, title: 'Support planning your visit' },
]

export const steps = [
  {
    image: '/images/step-upload.jpg',
    alt: 'Dentist examining a smiling patient',
    title: '1. Tell Us What You Need',
    text: 'Tell us in general terms about your plans and preferred travel dates. Do not submit clinical details or records through this website.',
  },
  {
    image: '/images/step-offer.jpg',
    alt: 'Dental X-ray shown on a clinic monitor',
    title: '2. Review Your Treatment Options',
    text: 'We help coordinate non-clinical planning; clinical records must only be shared through a secure, agreed process.',
  },
  {
    image: '/images/step-travel.jpg',
    alt: 'Travellers looking over an old town by the sea',
    title: '3. Plan Your Visit',
    text: 'Get help coordinating your appointments and practical details for your stay in Croatia.',
  },
]

export const stats: IconText[] = [
  { icon: ClipboardCheck, title: 'Dental treatment', text: 'The agreed clinical services are outlined in your proposal' },
  { icon: Building2, title: 'Accommodation', text: 'Your stay is arranged as part of the package' },
  { icon: CarFront, title: 'Local transfers', text: 'Transfers for your agreed itinerary are included' },
  { icon: Plane, title: 'Flights optional', text: 'Choose a package with or without airfare' },
]

export interface Package {
  title: string
  image: string
  alt: string
  features: string[]
  badge?: string
}

export const packages: Package[] = [
  {
    title: 'Dental Implants',
    image: '/images/1.png',
    alt: 'Dental implant treatment consultation',
    badge: 'Replacing missing teeth',
    features: ['Options for replacing missing teeth', 'Assessment and treatment stages', 'An individual plan from a dental professional'],
  },
  {
    title: 'Crowns & Bridges',
    image: '/images/2.png',
    alt: 'Dental crowns and bridges consultation',
    badge: 'Restorative dentistry',
    features: ['Restore damaged or weakened teeth', 'Discuss suitable crown and bridge materials', 'Understand the appointments involved'],
  },
  {
    title: 'Dental Veneers',
    image: '/images/3.png',
    alt: 'Dental veneers and cosmetic smile consultation',
    badge: 'Cosmetic dentistry',
    features: ['Explore options for changing tooth shape or colour', 'Discuss suitability and alternatives', 'Set realistic expectations with your dentist'],
  },
  {
    title: 'Smile Makeover',
    image: '/images/4.png',
    alt: 'Patient discussing a smile makeover with a dental professional',
    features: ['Explore combined restorative and cosmetic options', 'Discuss your goals and dental health', 'Build a plan around your clinical needs'],
  },
]
