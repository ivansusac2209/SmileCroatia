<template>
  <footer class="border-t border-line bg-[#f7f8f8]">
    <div class="container-page py-9 sm:py-11">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr]">
        <div class="max-w-xl">
          <RouterLink to="/" class="font-serif text-xl text-navy-900">SmileCroatia</RouterLink>
          <p class="mt-3 text-sm leading-6 text-muted">
            Dental care and travel coordination in Croatia, with clinical decisions made by qualified dental professionals.
          </p>
          <p class="mt-4 text-xs leading-5 text-muted">
            Please do not submit or email dental records, X-rays, scans, photographs of teeth, diagnoses or medical history.
            A secure clinical-document process is not yet available through this website.
          </p>
        </div>
        <nav aria-label="Footer navigation" class="grid grid-cols-2 gap-3 text-sm">
          <RouterLink to="/" class="text-navy-800 hover:text-sky-700">Home</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#dental-treatments' }" class="text-navy-800 hover:text-sky-700">Treatments</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#how-it-works' }" class="text-navy-800 hover:text-sky-700">How It Works</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#faq' }" class="text-navy-800 hover:text-sky-700">FAQ</RouterLink>
          <RouterLink :to="{ name: 'contact-details' }" class="text-navy-800 hover:text-sky-700">Contact</RouterLink>
        </nav>
      </div>
      <div class="mt-8 border-t border-line pt-5 text-xs leading-5 text-muted">
        <p>© {{ new Date().getFullYear() }} SmileCroatia. All rights reserved.</p>
        <p class="mt-2 max-w-3xl">
          Website information is general and is not a diagnosis or treatment recommendation. Treatment suitability, risks,
          alternatives, fees and outcomes must be discussed with the treating dental professional.
        </p>
      </div>
    </div>
  </footer>
</template>
