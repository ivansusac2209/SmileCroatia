<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Check, LoaderCircle } from 'lucide-vue-next'
import InquiryStepper from '@/components/contact/InquiryStepper.vue'
import FileDropzone from '@/components/contact/FileDropzone.vue'
import FormField from '@/components/ui/FormField.vue'
import TextareaCounter from '@/components/ui/TextareaCounter.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { inputClasses } from '@/components/ui/inputClasses'
import { useInquiryStore } from '@/stores/inquiry'
import { submitInquiry } from '@/lib/submitInquiry'

const store = useInquiryStore()
const router = useRouter()
const sending = ref(false)
const error = ref('')

const examples = [
  'Treatment plan from your dentist',
  'X-rays or 3D scans (CBCT)',
  'Photos of your teeth',
  'Any other relevant documents',
]

watch(() => store.needs, () => store.persist())
watch(() => store.details, () => store.persist(), { deep: true })

async function onSubmit() {
  error.value = ''
  sending.value = true
  try {
    await submitInquiry({ details: store.details, needs: store.needs, files: store.files })
    store.markSubmitted()
    router.push({ name: 'contact-sent' })
  } catch (e) {
    console.error(e)
    error.value = 'We could not send your inquiry right now. Your details should still be available on this page. Please try again in a moment. If the problem continues, contact us directly.'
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
        <h1 class="text-3xl text-navy-900 sm:text-4xl">Share Your Dental Information</h1>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
          If you have a treatment plan or dental records, you can share them here, but they are optional. Tell us what you are looking for and add any travel preferences. We will review your inquiry and aim to reply within 1–3 business days with a personalized proposal outlining estimated pricing and package inclusions. Any treatment recommendation must be confirmed by a dental professional.
        </p>
      </header>

      <form class="mt-10" novalidate @submit.prevent="onSubmit">
        <div class="grid gap-8 md:grid-cols-2">
          <div>
            <FileDropzone v-model="store.files" />
            <div class="mt-5 rounded-lg border border-line bg-surface p-4">
              <p class="text-sm font-medium text-navy-900">A few helpful notes</p>
              <p class="mt-2 text-xs leading-relaxed text-muted">
                You can start with the information you have. If you do not have scans or an existing treatment plan yet,
                you can still describe what you need and ask a question.
              </p>
              <p class="mt-2 text-xs leading-relaxed text-muted">
                Dental documents may contain sensitive health information. Please share only files relevant to your inquiry
                and remove unrelated personal details where possible.
              </p>
            </div>
            <p class="mt-5 text-sm text-navy-900">Helpful examples (all optional):</p>
            <ul class="mt-2 space-y-1 text-xs text-muted">
              <li v-for="item in examples" :key="item" class="flex items-center gap-2">
                <Check class="size-3.5 shrink-0 text-navy-800" /> {{ item }}
              </li>
            </ul>
          </div>

          <div class="flex flex-col">
            <FormField id="needs" label="Tell us about your dental needs" optional>
              <TextareaCounter
                id="needs"
                v-model="store.needs"
                :max="1000"
                :rows="4"
                placeholder="E.g. I am interested in crowns or implants and would like to understand the estimated cost and likely number of visits."
              />
            </FormField>

            <div class="mt-7 border-t border-line pt-6">
              <h2 class="text-lg font-semibold text-navy-900">Your travel preferences</h2>
              <p class="mt-1 text-sm leading-6 text-muted">These dates are flexible preferences, not fixed commitments. If your dates are not decided yet, you can leave them blank.</p>
              <div class="mt-4 grid grid-cols-1 items-start gap-3 sm:grid-cols-2 [&>div>label]:flex [&>div>label]:min-h-10 [&>div>label]:items-end">
                <FormField id="arrival" label="Preferred arrival" optional>
                  <input id="arrival" v-model="store.details.preferredArrival" type="date" :class="inputClasses()" />
                </FormField>
                <FormField id="departure" label="Preferred departure" optional>
                  <input id="departure" v-model="store.details.preferredDeparture" type="date" :min="store.details.preferredArrival || undefined" :class="inputClasses()" />
                </FormField>
                <FormField id="travelers" label="Number of travelers" optional>
                  <select id="travelers" v-model="store.details.travelers" :class="inputClasses()">
                    <option value="1">1 traveler</option>
                    <option value="2">2 travelers</option>
                    <option value="3">3 travelers</option>
                    <option value="4+">4 or more</option>
                  </select>
                </FormField>
                <div class="sm:col-span-2">
                  <FormField id="travelPreferences" label="Accommodation, transfers or other requests" optional>
                    <TextareaCounter id="travelPreferences" v-model="store.details.travelPreferences" :max="1000" :rows="2" placeholder="E.g. hotel preferences, airport pickup, mobility needs or flexible dates." />
                  </FormField>
                </div>
              </div>
            </div>

            <div class="mt-7 border-t border-line pt-6">
              <h2 class="text-lg font-semibold text-navy-900">How would you like to arrange your flight?</h2>
              <p class="mt-1 text-sm leading-6 text-muted">Choose your preference. This is a request only; no flight is searched, reserved or purchased when you submit this form.</p>
              <fieldset class="mt-4 space-y-3">
                <legend class="sr-only">Flight arrangement preference</legend>
                <label class="flex cursor-pointer gap-3 rounded-lg border border-line p-3">
                  <input v-model="store.details.flightArrangement" type="radio" value="assistance" name="flightArrangement" class="mt-1 size-4 shrink-0 accent-navy-800" />
                  <span>
                    <span class="block text-sm font-medium text-navy-900">I would like SmileCroatia to help arrange my flight</span>
                    <span class="mt-1 block text-xs leading-5 text-muted">Please contact me about flight options and the process before any booking or payment.</span>
                  </span>
                </label>
                <label class="flex cursor-pointer gap-3 rounded-lg border border-line p-3">
                  <input v-model="store.details.flightArrangement" type="radio" value="self" name="flightArrangement" class="mt-1 size-4 shrink-0 accent-navy-800" />
                  <span>
                    <span class="block text-sm font-medium text-navy-900">I will book my own flight</span>
                    <span class="mt-1 block text-xs leading-5 text-muted">I will share my flight details later so arrival coordination can be discussed.</span>
                  </span>
                </label>
              </fieldset>
              <div class="mt-4">
                <FormField id="departureAirport" label="Departure airport or city" optional>
                  <input id="departureAirport" v-model="store.details.departureAirport" type="text" maxlength="160" autocomplete="off" :class="inputClasses()" placeholder="e.g. London Heathrow (LHR)" />
                </FormField>
              </div>
            </div>

            <p class="mt-5 text-xs leading-relaxed text-muted">
              Your information will be used to respond to your inquiry and assess the next steps. Please do not upload
              identity documents or information that is not needed for an initial dental review.
            </p>
            <p v-if="error" class="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-danger" role="alert">{{ error }}</p>
          </div>
        </div>
        <div class="sticky bottom-0 z-20 mt-5 flex flex-col gap-2 border-t border-line bg-white/95 py-3 backdrop-blur sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
          <p class="max-w-xl text-xs leading-5 text-muted">Sending an inquiry does not commit you to treatment, travel bookings or payment.</p>
          <BaseButton type="submit" :disabled="sending" class="w-full shrink-0 sm:w-auto">
            <template v-if="sending"><LoaderCircle class="size-4 animate-spin" /> Sending inquiry…</template>
            <template v-else>Send My Inquiry <ArrowRight class="size-4" /></template>
          </BaseButton>
        </div>
      </form>
    </div>
  </section>
</template>
