<script setup lang="ts">
import HeroSection from '@/components/home/HeroSection.vue'
import BeforeAfterGallery from '@/components/home/BeforeAfterGallery.vue'
import FeaturedPackages from '@/components/home/FeaturedPackages.vue'
import PackageIncludes from '@/components/home/PackageIncludes.vue'
import HowItWorks from '@/components/home/HowItWorks.vue'
import StatsStrip from '@/components/home/StatsStrip.vue'
import PartnerClinics from '@/components/home/PartnerClinics.vue'
import PatientStories from '@/components/home/PatientStories.vue'

const faqs = [
  { question: 'How do I get started?', answer: 'Tell us about your general plans and travel preferences. Please use this form for contact and travel details only; do not send clinical records or health information. We aim to reply within one business day.' },
  { question: 'How much does a dental trip cost?', answer: 'Every proposal is personalized. Within one business day, we aim to provide a tailored package outlining the estimated total cost, planned treatment, agreed travel arrangements and a clear breakdown of what is included and excluded. Final treatment recommendations and clinical costs depend on an assessment by a dental professional.' },
  { question: 'What does the SmileCroatia package include?', answer: 'Your personalized package brings together the agreed dental treatment, accommodation and local transfers. You can choose whether to add flights. Your written proposal will identify the exact services, providers and arrangements included.' },
  { question: 'Are flights included in the package?', answer: 'Flights are optional. You can choose a package with or without airfare. Your written proposal will clearly state whether flights are included, the itinerary and the total package price. Do not book travel until the relevant arrangements have been confirmed in writing.' },
  { question: 'How does payment work?', answer: 'Your personalized proposal will state the total price for your selected package, what is included and excluded, the payment schedule and any deposit. The applicable payment, cancellation and refund terms will be provided in writing before you commit.' },
  { question: 'What happens if I need to cancel or change my dates?', answer: 'Cancellation and change terms depend on the services booked and the relevant providers’ policies. We will explain the applicable terms, including any non-refundable deposits or supplier costs, before you pay or confirm bookings.' },
  { question: 'How do I know the treatment is right for me?', answer: 'SmileCroatia helps coordinate communication and planning, but does not replace a dentist’s clinical judgment. A qualified dental professional must assess your case, confirm suitability and explain the risks, alternatives, treatment stages and expected results.' },
  { question: 'Can all dental treatment be completed in one trip?', answer: 'Not always. Some treatments, including certain implant procedures, may require healing time and a later visit. The treating dental professional will explain the likely stages before you make travel commitments.' },
  { question: 'Who supports me during my stay?', answer: 'SmileCroatia coordinates the travel arrangements included in your package and is your contact for those arrangements. Clinical care is provided by the dental clinic and the treating dental professionals, who are responsible for clinical decisions and treatment.' },
  { question: 'Can I contact you before I have a dental treatment plan?', answer: 'Yes. You can send a general inquiry with your contact and travel preferences. Do not upload or email X-rays, scans, photographs of teeth, diagnoses or treatment plans. A secure document-sharing process must be arranged before clinical records are transferred.' },
]
</script>

<template>
  <HeroSection />
  <StatsStrip />
  <FeaturedPackages />
  <PackageIncludes />
  <HowItWorks />
  <BeforeAfterGallery />
  <PatientStories />
  <PartnerClinics />
  <section id="faq" class="scroll-mt-24 border-t border-line bg-white py-10 lg:py-14" aria-labelledby="faq-title">
    <div class="container-page grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
      <div>
        <p class="text-xs font-semibold tracking-[0.15em] text-muted">GOOD TO KNOW</p>
        <h2 id="faq-title" class="mt-2 text-3xl text-navy-900 lg:text-4xl">Frequently Asked Questions</h2>
        <p class="mt-3 max-w-sm text-sm leading-6 text-muted">Clear answers before you plan your dental trip.</p>
      </div>
      <div class="divide-y divide-line border-y border-line">
        <details v-for="faq in faqs" :key="faq.question" class="group py-4">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-navy-900">
            {{ faq.question }}
            <span class="text-lg text-sky-700 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-muted">{{ faq.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
