<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, LoaderCircle } from 'lucide-vue-next'
import InquiryStepper from '@/components/contact/InquiryStepper.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useInquiryStore } from '@/stores/inquiry'
import { submitInquiry } from '@/lib/submitInquiry'

const store = useInquiryStore()
const router = useRouter()
const sending = ref(false)
const error = ref('')

watch(() => store.needs, () => store.persist())

async function onSubmit() {
  error.value = ''
  sending.value = true
  try {
    await submitInquiry({ details: store.details })
    store.markSubmitted()
    router.push({ name: 'contact-sent' })
  } catch (e) {
    console.error(e)
    error.value = 'We could not send your inquiry right now. Please try again in a moment or contact us directly.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="container-page py-10 lg:py-14">
    <InquiryStepper :current="2" />

    <div class="mx-auto mt-10 max-w-2xl">
      <header class="text-center">
        <h1 class="text-3xl text-navy-900 sm:text-4xl">Next Steps for Your Inquiry</h1>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
          We can answer general questions about our coordination service and explain how to contact an independent dental clinic.
          A dental professional at the clinic is solely responsible for reviewing records, deciding whether treatment is suitable,
          recommending treatment and providing clinical care.
        </p>
      </header>

      <div class="mt-8 rounded-lg border border-line bg-surface p-5">
        <h2 class="text-base font-semibold text-navy-900">Please do not send medical records through this form</h2>
        <p class="mt-2 text-sm leading-6 text-muted">
          This temporary inquiry form does not accept X-rays, scans, photographs, treatment plans or other health records.
          Please do not include diagnoses, medical history or other sensitive health information in the message field.
          If a clinic needs records, ask the clinic to provide its own secure submission method.
        </p>
      </div>

      <div class="mt-5 rounded-lg border border-line p-5">
        <h2 class="text-base font-semibold text-navy-900">Treatment payments and travel arrangements</h2>
        <p class="mt-2 text-sm leading-6 text-muted">
          Dental treatment is provided independently by the clinic. Do not make treatment payments to Vikano d.o.o.
          through this website. This form does not make a treatment, accommodation, transport or travel booking.
        </p>
      </div>

      <form class="mt-8" novalidate @submit.prevent="onSubmit">
        <p class="text-sm leading-6 text-muted">
          By sending this form, you are asking Vikano d.o.o. to contact you about your general inquiry.
          Sending an inquiry does not create a treatment contract or a travel booking.
        </p>
        <p v-if="error" class="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-danger" role="alert">{{ error }}</p>
        <div class="mt-6 flex justify-end">
          <BaseButton type="submit" :disabled="sending" class="w-full sm:w-auto">
            <template v-if="sending"><LoaderCircle class="size-4 animate-spin" /> Sending inquiry…</template>
            <template v-else>Send My Inquiry <ArrowRight class="size-4" /></template>
          </BaseButton>
        </div>
      </form>
    </div>
  </section>
</template>
