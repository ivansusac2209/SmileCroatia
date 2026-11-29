<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import PackageCard from '@/components/home/PackageCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { packages } from '@/data/home'
</script>

<template>
  <section id="dental-treatments" class="scroll-mt-24 bg-[#f7f7f2] py-12 sm:py-16 lg:py-20" aria-labelledby="packages-title">
    <div class="container-page">
      <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div class="max-w-3xl">
          <p class="inline-flex items-center rounded-full border border-[#d7e3e1] bg-white px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.16em] text-sky-700">TREATMENT OPTIONS</p>
          <h2 id="packages-title" class="mt-3 text-3xl leading-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">Explore Our Dental Treatments</h2>
          <p class="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">Tell us what you would like to improve, and we’ll help coordinate the next steps with a dental provider. Your personalized package brings the agreed dental treatment, accommodation and local transfers together, with flights available as an optional extra.</p>
        </div>
        <RouterLink :to="{ name: 'contact-details' }" class="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-sky-700 hover:text-navy-800">Get My Personalized Proposal <ArrowRight class="size-4" /></RouterLink>
      </div>

      <div class="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
        <PackageCard
          v-for="pkg in packages"
          :key="pkg.title"
          :pkg="pkg"
          class="w-[84%] shrink-0 snap-start sm:w-auto sm:shrink"
        />
      </div>
      <p class="mt-1 text-xs text-muted sm:hidden">Swipe to explore all treatments <span aria-hidden="true">→</span></p>

      <p class="mx-auto mt-5 max-w-4xl text-center text-xs leading-5 text-muted">All treatment options are subject to an individual assessment by a qualified dental professional. Your written proposal will identify the treatment and travel services included, the total package price and whether flights are included.</p>
      <div class="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#e3e8e5] bg-white p-6 shadow-[0_8px_28px_rgba(16,40,58,0.045)] sm:flex-row sm:items-center sm:p-7">
        <div>
          <h3 class="text-lg text-navy-900">Not sure which treatment you need?</h3>
          <p class="mt-1 text-sm leading-relaxed text-muted">You don’t need to know the exact treatment. Tell us about your goals and we’ll help you understand the next steps.</p>
        </div>
        <BaseButton :to="{ name: 'contact-details' }" class="shrink-0">Get My Personalized Proposal <ArrowRight class="size-4" /></BaseButton>
      </div>
    </div>
  </section>
</template>
