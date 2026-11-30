<script setup lang="ts">
import { ArrowUpRight, MapPin, Sailboat, Waves } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'

const destinations = [
  {
    name: 'Split & Trogir',
    detail: 'Historic waterfronts, stone streets and an easy starting point for exploring the coast.',
    image: '/images/step-travel.jpg',
    alt: 'Travellers looking over a historic Croatian coastal town',
    tag: 'HERITAGE & CITY LIFE',
  },
  {
    name: 'Dalmatian Islands',
    detail: 'Island towns, quiet coves and clear Adriatic water, from relaxed afternoons to day-long discoveries.',
    image: '/images/primosten.avif',
    alt: 'Croatian Adriatic coastline and island scenery',
    tag: 'ISLAND ESCAPES',
  },
  {
    name: 'The Adriatic Coast',
    detail: 'Seaside promenades, local food and beautiful places to slow down between appointments.',
    image: '/images/primostennn.jpg',
    alt: 'Aerial view of Primošten on the Adriatic coast',
    tag: 'SLOW COASTAL DAYS',
  },
]

const routes = [
  {
    name: 'Split · Trogir · Blue Lagoon',
    type: 'COAST & CULTURE',
    description: 'A route idea combining a historic town, coastal scenery and time by the sea.',
    icon: MapPin,
  },
  {
    name: 'Šolta · Brač',
    type: 'ISLAND TIME',
    description: 'Discover island harbours, swimming spots and laid-back Dalmatian villages.',
    icon: Waves,
  },
  {
    name: 'Hvar · Pakleni Islands',
    type: 'BOAT & SEA',
    description: 'An Adriatic escape inspired by sunny waterfronts and secluded bays.',
    icon: Sailboat,
  },
]
</script>

<template>
  <section id="explore-croatia" class="scroll-mt-24 bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="explore-croatia-title">
    <div class="container-page">
      <div class="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <div>
          <p class="text-[11px] font-semibold tracking-[0.18em] text-[#9b7846]">BEYOND THE APPOINTMENT</p>
          <h2 id="explore-croatia-title" class="mt-3 text-3xl leading-tight text-navy-900 sm:text-4xl lg:text-[2.7rem]">Discover a different side of Croatia</h2>
        </div>
        <p class="max-w-2xl text-sm leading-7 text-muted sm:text-base">
          From historic coastal towns to island hideaways, Croatia offers plenty to explore around your visit. Find inspiration for the time you spend here, at a pace that works with your plans and treatment schedule.
        </p>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-3">
        <article v-for="place in destinations" :key="place.name" class="group overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-lg">
          <div class="relative overflow-hidden">
            <img :src="place.image" :alt="place.alt" class="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
            <span class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-semibold tracking-[0.14em] text-navy-900 backdrop-blur">{{ place.tag }}</span>
          </div>
          <div class="p-5">
            <h3 class="font-serif text-xl text-navy-900">{{ place.name }}</h3>
            <p class="mt-2 text-sm leading-6 text-muted">{{ place.detail }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="croatia-routes" class="scroll-mt-24 border-y border-[#e8e4da] bg-[#f6f5f0] py-14 sm:py-16" aria-labelledby="croatia-routes-title">
    <div class="container-page">
      <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div class="max-w-2xl">
          <p class="text-[11px] font-semibold tracking-[0.18em] text-[#9b7846]">ROUTES & EXPERIENCES</p>
          <h2 id="croatia-routes-title" class="mt-3 text-3xl leading-tight text-navy-900 sm:text-4xl">Find your kind of Adriatic escape</h2>
          <p class="mt-3 text-sm leading-7 text-muted sm:text-base">A little inspiration for days on the coast, island visits and time out on the water.</p>
        </div>
        <BaseButton :to="{ name: 'contact-details' }" variant="outline" class="shrink-0">Ask About Your Stay <ArrowUpRight class="size-4" /></BaseButton>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-3">
        <article v-for="(route, index) in routes" :key="route.name" class="rounded-xl border border-[#e4e0d6] bg-white p-5 sm:p-6">
          <div class="flex size-11 items-center justify-center rounded-full bg-[#f4efe5] text-[#9b7846]">
            <component :is="route.icon" class="size-5" stroke-width="1.6" />
          </div>
          <p class="mt-5 text-[10px] font-semibold tracking-[0.16em] text-[#9b7846]">{{ route.type }}</p>
          <h3 class="mt-2 font-serif text-xl leading-snug text-navy-900">{{ route.name }}</h3>
          <p class="mt-2 text-sm leading-6 text-muted">{{ route.description }}</p>
          <p class="mt-5 border-t border-line pt-3 text-xs leading-5 text-muted">Suggested itinerary · Details depend on season, weather and local provider availability.</p>
        </article>
      </div>
      <div class="mt-7 flex items-start gap-3 rounded-lg border border-[#e4e0d6] bg-white/70 p-4">
        <Sailboat class="mt-0.5 size-5 shrink-0 text-[#9b7846]" />
        <p class="text-xs leading-5 text-muted">These routes are travel inspiration, not confirmed tours or transport services. Any boat trip, transfer or excursion would need to be arranged separately with an appropriately qualified local provider and confirmed for your dates.</p>
      </div>
    </div>
  </section>
</template>
