import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TreatmentView from '@/views/TreatmentView.vue'
import { useInquiryStore } from '@/stores/inquiry'
import { faqs } from '@/data/faqs'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'Dental Tourism in Croatia | SmileCroatia',
        description: 'Plan dental treatment in Croatia with SmileCroatia. Explore dental implants, crowns, veneers and personalized treatment planning with support for accommodation and local transfers.',
      },
    },
    {
      path: '/treatments/:slug',
      name: 'treatment-detail',
      component: TreatmentView,
      meta: {
        title: 'Dental Treatments in Croatia | SmileCroatia',
        description: 'Explore dental treatment options in Croatia with SmileCroatia. Compare implants, crowns, bridges and veneers, then request a personalized proposal and travel plan.',
      },
    },
    { path: '/contact', redirect: { name: 'contact-details' } },
    {
      path: '/contact/details',
      name: 'contact-details',
      component: () => import('@/views/ContactDetailsView.vue'),
      meta: { title: 'Your Details | SmileCroatia', robots: 'noindex, nofollow' },
    },
    {
      path: '/contact/upload',
      name: 'contact-upload',
      component: () => import('@/views/ContactUploadView.vue'),
      meta: { title: 'Send Your Dental Inquiry | SmileCroatia', robots: 'noindex, nofollow', requiresDetails: true },
    },
    {
      path: '/contact/sent',
      name: 'contact-sent',
      component: () => import('@/views/ContactSentView.vue'),
      meta: { title: 'Inquiry Received | SmileCroatia', robots: 'noindex, nofollow', requiresSubmitted: true },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const inquiry = useInquiryStore()
  if (to.meta.requiresDetails && !inquiry.detailsComplete) return { name: 'contact-details' }
  if (to.meta.requiresSubmitted && !inquiry.submittedName) return { name: 'contact-details' }
})

router.afterEach((to) => {
  const treatmentSeo: Record<string, { title: string; description: string }> = {
    'dental-implants': {
      title: 'Dental Implants in Croatia | SmileCroatia',
      description: 'Explore dental implants in Croatia with SmileCroatia. Learn about treatment stages, healing time and personalized planning with support for your dental trip.',
    },
    'crowns-bridges': {
      title: 'Dental Crowns & Bridges in Croatia | SmileCroatia',
      description: 'Explore dental crowns and bridges in Croatia. Understand restorative treatment options and coordinate your dental trip with SmileCroatia.',
    },
    'dental-veneers': {
      title: 'Dental Veneers in Croatia | SmileCroatia',
      description: 'Explore dental veneers in Croatia. Learn about suitability, treatment alternatives and personalized planning with SmileCroatia.',
    },
    'smile-makeover': {
      title: 'Smile Makeover in Croatia | SmileCroatia',
      description: 'Explore personalized smile makeover options in Croatia. Coordinate treatment planning, clinic communication and travel arrangements with SmileCroatia.',
    },
  }
  const slug = String(to.params.slug ?? '')
  const specificSeo = to.name === 'treatment-detail' ? treatmentSeo[slug] : undefined
  const title = specificSeo?.title ?? (to.meta.title as string) ?? 'SmileCroatia'
  document.title = title

  const setMeta = (selector: string, attribute: string, value: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(selector)
    if (!element) {
      element = document.createElement('meta')
      if (selector.startsWith('meta[name=')) {
        element.name = selector.match(/meta\[name="([^"]+)"\]/)?.[1] ?? ''
      } else {
        element.setAttribute('property', selector.match(/meta\[property="([^"]+)"\]/)?.[1] ?? '')
      }
      document.head.appendChild(element)
    }
    element.setAttribute(attribute, value)
  }

  const description = specificSeo?.description ?? (to.meta.description as string) ?? 'Personalized dental care proposals in Croatia with SmileCroatia.'
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[name="robots"]', 'content', (to.meta.robots as string) ?? 'index, follow')
  setMeta('meta[property="og:title"]', 'content', document.title)
  setMeta('meta[name="twitter:title"]', 'content', document.title)
  setMeta('meta[name="twitter:description"]', 'content', description)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:image"]', 'content', 'https://smilecroatia.net/images/hero.jpg')
  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image')
  setMeta('meta[name="twitter:image"]', 'content', 'https://smilecroatia.net/images/hero.jpg')
  setMeta('meta[property="og:url"]', 'content', 'https://smilecroatia.net' + to.path)

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = 'https://smilecroatia.net' + to.path

  const structuredDataId = 'smilecroatia-page-structured-data'
  let structuredData = document.head.querySelector<HTMLScriptElement>(`script#${structuredDataId}`)
  if (!structuredData) {
    structuredData = document.createElement('script')
    structuredData.id = structuredDataId
    structuredData.type = 'application/ld+json'
    document.head.appendChild(structuredData)
  }

  const pageUrl = 'https://smilecroatia.net' + to.path
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://smilecroatia.net/' },
    ...(specificSeo ? [{ '@type': 'ListItem', position: 2, name: specificSeo.title.replace(' | SmileCroatia', ''), item: pageUrl }] : []),
  ]
  const schema = to.name === 'home'
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'SmileCroatia',
          url: 'https://smilecroatia.net/',
          description,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ]
    : [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
      ]
  structuredData.textContent = JSON.stringify(schema).replace(/</g, '\\u003c')
})
