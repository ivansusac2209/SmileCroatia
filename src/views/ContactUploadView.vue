<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, LoaderCircle } from 'lucide-vue-next'
import InquiryStepper from '@/components/contact/InquiryStepper.vue'
import FormField from '@/components/ui/FormField.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { inputClasses } from '@/components/ui/inputClasses'
import { useInquiryStore } from '@/stores/inquiry'
import { submitInquiry } from '@/lib/submitInquiry'

const store = useInquiryStore()
const router = useRouter()
const sending = ref(false)
const error = ref('')

watch(() => store.details, () => store.persist(), { deep: true })

async function onSubmit() {
  error.value = ''
  sending.value = true
  try {
    await submitInquiry({ details: store.details })
    store.markSubmitted()
    router.push({ name: 'contact-sent' })
  } catch (e) {
    console.error(e)
    error.value = e instanceof Error
      ? e.message
      : 'We could not send your inquiry right now. Please try again in a moment.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="container-page py-10 lg:py-14">
    <InquiryStepper :current="2" />

    <div class="mx-auto mt-10 max-w-4xl">
      <header class="text-center">
        <h1 class="text-3xl text-navy-900 sm:text-4xl">Plan Your Visit</h1>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
          Add any travel details you already know. These are preferences, not confirmed bookings. We will aim to reply
          within 1–3 business days with information about the next steps.
        </p>
      </header>

      <form class="mt-10" novalidate @submit.prevent="onSubmit">
        <div class="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
          <FormField id="arrival" label="Preferred arrival date" optional>
            <input id="arrival" v-model="store.details.preferredArrival" type="date" :class="inputClasses()" />
          </FormField>
          <FormField id="departure" label="Preferred departure date" optional>
            <input
              id="departure"
              v-model="store.details.preferredDeparture"
              type="date"
              :min="store.details.preferredArrival || undefined"
              :class="inputClasses()"
            />
          </FormField>
          <FormField id="travelers" label="Number of travelers" optional>
            <select id="travelers" v-model="store.details.travelers" :class="inputClasses()">
              <option value="1">1 traveler</option>
              <option value="2">2 travelers</option>
              <option value="3">3 travelers</option>
              <option value="4+">4 or more</option>
            </select>
          </FormField>
          <FormField id="accommodationPreference" label="Accommodation preference" optional>
            <select id="accommodationPreference" v-model="store.details.accommodationPreference" :class="inputClasses()">
              <option value="no-preference">No preference</option>
              <option value="hotel">Hotel</option>
              <option value="apartment">Apartment</option>
            </select>
          </FormField>
        </div>

        <div class="mx-auto mt-6 max-w-2xl rounded-lg border border-line bg-surface p-4">
          <p class="text-sm font-medium text-navy-900">Important: do not upload or email dental records yet</p>
          <p class="mt-2 text-xs leading-relaxed text-muted">
            This form does not accept files or health information. Do not send X-rays, scans, photographs of your teeth,
            diagnoses, medical history or treatment plans by email. We are separating travel inquiries from clinical
            records while a secure document-sharing process and the required privacy arrangements are finalized.
          </p>
        </div>

        <p v-if="error" class="mx-auto mt-4 max-w-2xl rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-danger" role="alert">{{ error }}</p>

        <div class="sticky bottom-0 z-20 mt-7 flex flex-col gap-2 border-t border-line bg-white/95 py-3 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <p class="max-w-xl text-xs leading-5 text-muted">
            Sending an inquiry does not commit you to treatment or travel bookings. Please share only the contact and travel details requested above.
          </p>
          <BaseButton type="submit" :disabled="sending" class="w-full shrink-0 sm:w-auto">
            <template v-if="sending"><LoaderCircle class="size-4 animate-spin" /> Sending inquiry…</template>
            <template v-else>Send My Inquiry <ArrowRight class="size-4" /></template>
          </BaseButton>
        </div>
      </form>
    </div>
  </section>
</template>
