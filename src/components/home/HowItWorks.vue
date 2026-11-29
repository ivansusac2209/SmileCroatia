<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import { steps } from '@/data/home'
</script>

<template>
  <section id="how-it-works" class="scroll-mt-24 overflow-hidden border-y border-line/70 bg-white" aria-labelledby="how-it-works-title">
    <div class="grid lg:min-h-[300px] lg:grid-cols-[0.76fr_1.24fr]">
      <div class="relative min-h-52 overflow-hidden lg:min-h-full">
        <img src="/images/step-travel.jpg" alt="Croatia’s Adriatic coast and historic waterfront" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-r from-transparent to-white/70" />
      </div>
      <div class="container-page py-8 lg:py-6 lg:pl-8">
        <p class="text-xs font-semibold tracking-[0.15em] text-sky-700">FROM FIRST MESSAGE TO ADRIATIC COAST</p>
        <h2 id="how-it-works-title" class="mt-2 text-3xl text-navy-900 lg:text-4xl">How It Works</h2>
        <p class="mt-2 text-sm leading-relaxed text-muted sm:text-base">We bring your agreed dental treatment and your Croatian stay together in one personalized package. You can choose whether to include flights, and you will see exactly what is covered before confirming.</p>
        <ol class="mt-6 grid gap-5 sm:grid-cols-3 sm:gap-4">
          <li v-for="(step, index) in steps" :key="step.title" class="relative">
            <div class="flex items-center gap-3">
              <span class="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-sky-500 text-sm font-semibold text-sky-600">{{ index + 1 }}</span>
              <h3 class="text-sm font-semibold text-navy-900">{{ ['Tell Us What You Need', 'Review Your Package', 'Travel with a Plan'][index] }}</h3>
              <ChevronRight v-if="index < 2" class="ml-auto hidden size-4 text-navy-800 sm:block" />
            </div>
            <p class="mt-2 pl-12 text-xs leading-[1.55] text-muted">{{ ['Share your contact details and general travel preferences. Please do not submit clinical information or records through this website.', 'We coordinate the proposed treatment and travel arrangements with the relevant providers. Your written proposal explains the package contents, total price and flight option before you decide.', 'Once the arrangements are confirmed, travel to Croatia for the agreed appointments and stay. Your dental provider is responsible for clinical care and treatment decisions.'][index] }}</p>
          </li>
        </ol>
        <p class="mt-5 text-xs leading-5 text-muted">Leisure activities and sightseeing are not automatically included unless they are expressly listed in your written package proposal. Your free time depends on your treatment plan and appointment schedule.</p>
      </div>
    </div>
  </section>
</template>
