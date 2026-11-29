<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import type { Package } from '@/data/home'

defineProps<{ pkg: Package }>()
</script>

<template>
  <article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e5e9e7] bg-white shadow-[0_8px_28px_rgba(16,40,58,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbdad9] hover:shadow-[0_18px_42px_rgba(16,40,58,0.11)]">
    <div class="relative overflow-hidden bg-[#edf1ef]">
      <img :src="pkg.image" :alt="pkg.alt" class="aspect-[1.45/1] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" loading="lazy" />
      <span v-if="pkg.badge" class="absolute bottom-3 left-3 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-wide text-navy-900 shadow-sm backdrop-blur">{{ pkg.badge }}</span>
    </div>
    <div class="flex flex-1 flex-col px-5 pb-5 pt-4">
      <h3 class="font-serif text-xl font-semibold tracking-tight text-navy-900">{{ pkg.title }}</h3>
      <p class="mt-2 min-h-10 text-sm leading-6 text-muted">{{ ({
        'Dental Implants': 'Explore options for replacing missing teeth.',
        'Crowns & Bridges': 'Explore options for restoring damaged or weakened teeth.',
        'Dental Veneers': 'Explore whether veneers may suit your teeth and goals.',
        'Smile Makeover': 'Explore treatment options tailored to your goals and oral health.',
      } as Record<string, string>)[pkg.title] }}</p>
      <div class="mt-auto border-t border-line pt-4">
        <RouterLink :to="{ name: 'treatment-detail', params: { slug: ({ 'Dental Implants': 'dental-implants', 'Crowns & Bridges': 'crowns-bridges', 'Dental Veneers': 'dental-veneers', 'Smile Makeover': 'smile-makeover' } as Record<string, string>)[pkg.title] } }" class="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition-colors hover:text-navy-900">
          Explore treatment <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
        </RouterLink>
      </div>
    </div>
  </article>
</template>
