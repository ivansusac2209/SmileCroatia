<script setup lang="ts">
import { ArrowRight, Compass, HeartHandshake, Stethoscope } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<template>
  <section class="overflow-hidden bg-[#f6f5f0]">
    <div class="container-page grid items-center gap-8 py-9 sm:py-14 lg:min-h-[570px] lg:grid-cols-[0.94fr_1.06fr] lg:gap-12 lg:py-16">
      <div class="max-w-2xl">
        <p class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#9b7846]">
          <span class="h-px w-7 bg-[#b99661]" />
          DENTAL CARE · CROATIAN EXPERIENCES
        </p>
        <h1 class="mt-5 text-[2.55rem] leading-[1.04] text-navy-900 sm:text-5xl lg:text-[3.8rem]">
          A healthier smile.<br />
          <span class="text-[#9b7846]">A richer Croatian escape.</span>
        </h1>
        <p class="mt-5 max-w-xl text-base leading-7 text-[#52616a] sm:text-lg sm:leading-8">
          Discover dental care in Croatia and make time for the places that make this coast unforgettable. We help coordinate your clinic conversations and the practical details of your stay.
        </p>
        <div class="mt-7 flex flex-col gap-3 sm:flex-row">
          <BaseButton :to="{ name: 'contact-details' }">Plan Your Dental Visit <ArrowRight class="size-4" /></BaseButton>
          <BaseButton :to="{ path: '/', hash: '#explore-croatia' }" variant="outline">Explore Croatia <Compass class="size-4" /></BaseButton>
        </div>
        <div class="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
          <div class="flex items-center gap-2 rounded-lg border border-[#e4e1d8] bg-white/70 p-3 text-xs font-medium leading-5 text-navy-900">
            <Stethoscope class="size-5 shrink-0 text-[#9b7846]" /> Dentist-led care
          </div>
          <div class="flex items-center gap-2 rounded-lg border border-[#e4e1d8] bg-white/70 p-3 text-xs font-medium leading-5 text-navy-900">
            <HeartHandshake class="size-5 shrink-0 text-[#9b7846]" /> Personal coordination
          </div>
          <div class="col-span-2 flex items-center gap-2 rounded-lg border border-[#e4e1d8] bg-white/70 p-3 text-xs font-medium leading-5 text-navy-900 sm:col-span-1">
            <Compass class="size-5 shrink-0 text-[#9b7846]" /> Discover the Adriatic
          </div>
        </div>
      </div>

      <div class="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[430px] lg:min-h-[465px]">
        <img
          src="/images/primostennn.jpg"
          alt="Primošten on Croatia’s Adriatic coast, surrounded by clear blue sea"
          class="absolute inset-0 h-full w-full object-cover"
          fetchpriority="high"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-[#10283a]/65 via-transparent to-transparent" />
        <div class="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
          <p class="text-[10px] font-semibold tracking-[0.18em] text-[#ead5ad]">THE ADRIATIC, AT YOUR PACE</p>
          <p class="mt-2 max-w-sm font-serif text-2xl leading-tight sm:text-3xl">Make your time in Croatia part of the experience.</p>
        </div>
        <div class="absolute right-4 top-4 rounded-full border border-white/40 bg-white/90 px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-navy-900 backdrop-blur">
          CROATIA · ADRIATIC
        </div>
      </div>
    </div>
  </section>
</template>
