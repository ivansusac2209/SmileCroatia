<script setup lang="ts">
import { ArrowRight, BedDouble, CarFront, ClipboardCheck, Headset, Plane } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'

const included = [
  { icon: ClipboardCheck, title: 'Dental treatment', text: 'Your personalized proposal sets out the agreed treatment plan and the clinical services included in the package.' },
  { icon: BedDouble, title: 'Accommodation', text: 'Accommodation in Croatia is arranged as part of your dental trip and specified in your proposal.' },
  { icon: CarFront, title: 'Local transfers', text: 'Local transfers for the agreed itinerary are arranged as part of your package.' },
  { icon: Headset, title: 'A dedicated coordinator', text: 'Your coordinator helps bring the agreed dental and travel arrangements together and keeps you informed.' },
]
</script>

<template>
  <section id="package-includes" class="scroll-mt-24 border-y border-line bg-[#f7f8f8] py-12 sm:py-14 lg:py-16" aria-labelledby="package-includes-title">
    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-semibold tracking-[0.16em] text-sky-700">ONE COORDINATED PACKAGE</p>
        <h2 id="package-includes-title" class="mt-3 text-3xl text-navy-900 sm:text-4xl">Your dental trip, organized in one place</h2>
        <p class="mt-3 text-sm leading-6 text-muted sm:text-base">SmileCroatia brings your agreed dental treatment, accommodation and local transfers together in one package. You can choose whether to add your flights.</p>
      </div>
      <div class="-mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
        <article v-for="item in included" :key="item.title" class="w-[82%] shrink-0 snap-start border border-line bg-white p-5 sm:w-auto sm:shrink sm:p-6">
          <component :is="item.icon" class="size-7 text-sky-700" stroke-width="1.5" />
          <h3 class="mt-4 font-serif text-xl text-navy-900">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-muted">{{ item.text }}</p>
        </article>
      </div>
      <p class="mt-1 text-xs text-muted sm:hidden">Swipe to explore the included services <span aria-hidden="true">→</span></p>
      <div class="mt-6 flex flex-col items-start justify-between gap-4 border border-[#dce5eb] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <div class="max-w-2xl">
          <h3 class="text-lg font-semibold text-navy-900">A plan made for you, not a one-size-fits-all package</h3>
          <p class="mt-1 text-sm leading-6 text-muted">Before you commit, your written proposal will show the total price, the services included, whether flights are included and the applicable payment and cancellation terms.</p>
        </div>
        <BaseButton :to="{ name: 'contact-details' }" class="shrink-0">Get My Personalized Proposal <ArrowRight class="size-4" /></BaseButton>
      </div>
      <p class="mt-4 flex items-start justify-center gap-2 text-center text-xs leading-5 text-muted"><Plane class="mt-0.5 size-4 shrink-0" />Flights are optional. Your proposal will clearly state whether airfare is part of your selected package. Clinical recommendations and the suitability, timing and scope of treatment are determined by your dental provider.</p>
    </div>
  </section>
</template>
