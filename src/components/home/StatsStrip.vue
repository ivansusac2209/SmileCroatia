<script setup lang="ts">
import { stats } from '@/data/home'
</script>

<template>
  <section id="why-smilecroatia" class="scroll-mt-24 overflow-hidden bg-[#10283a] py-10 text-white sm:py-14" aria-labelledby="why-title">
    <div class="container-page">
      <div class="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <p class="text-[0.68rem] font-semibold tracking-[0.2em] text-[#b9d2d9]">THE SMILECROATIA PACKAGE</p>
        <h2 id="why-title" class="mt-3 text-3xl leading-tight text-white sm:text-4xl">The important details, brought together</h2>
        <p class="mt-3 text-sm leading-6 text-white/70 sm:text-base sm:leading-7">A clear starting point for planning dental care in Croatia. Your written proposal sets out the services, providers, total price and travel arrangements before you decide.</p>
      </div>
      <ul class="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0">
        <li
          v-for="(stat, i) in stats"
          :key="stat.title"
          class="flex min-w-0 flex-col items-center rounded-xl border border-white/10 bg-white/[0.045] px-3 py-5 text-center sm:rounded-none sm:border-0 sm:border-l sm:border-white/15 sm:bg-transparent sm:px-5 sm:py-2"
          :class="{ 'sm:border-l-0': i === 0 }"
        >
          <span class="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#d8e9e9] sm:size-12">
            <component :is="stat.icon" class="size-5 sm:size-6" stroke-width="1.6" />
          </span>
          <p class="mt-3 font-serif text-lg leading-tight text-white sm:text-xl">{{ stat.title }}</p>
          <p class="mt-2 max-w-[15rem] text-xs leading-5 text-white/65">{{ stat.text }}</p>
        </li>
      </ul>
      <p class="mx-auto mt-7 max-w-3xl text-center text-[0.7rem] leading-5 text-white/55">The exact scope of each package is confirmed in writing. Clinical suitability, treatment recommendations and clinical outcomes are determined by the treating dental professionals.</p>
    </div>
  </section>
</template>
