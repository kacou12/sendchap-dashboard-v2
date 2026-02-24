<template>
  <div class="flex gap-3">
    <button
      v-for="country in countries"
      :key="country.code"
      @click="selectCountry(country.code)"
      class="flex items-center gap-4 px-4 py-3 rounded-2xl border-2 transition-all duration-200"
      :class="[
        selectedCountry === country.code
          ? 'border-primary bg-white shadow-md scale-105'
          : 'border-neutral-200 bg-white grayscale blur-[0.5px] hover:grayscale-0 hover:blur-0',
      ]"
    >
      <!-- Contenu identique -->
      <div class="w-5 h-5 rounded-full overflow-hidden flex-shrink-0">
        <img :src="country.flag" :alt="country.name" class="w-full h-full object-cover" />
      </div>
      <span
        class="flex-1 text-left font-medium text-sm"
        :class="selectedCountry === country.code ? 'text-neutral-900' : 'text-neutral-400'"
      >
        {{ country.name }}
      </span>
      <section class="w-5 h-5">
        <div
          v-if="selectedCountry === country.code"
          class="w-5 h-5 rounded-full bg-primary-50 flex items-center justify-center"
        >
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </section>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Country {
  code: string
  name: string
  flag: string
}

const countries = ref<Country[]>([
  {
    code: 'CI',
    name: "Côte d'Ivoire",
    flag: 'https://flagcdn.com/w320/ci.png',
  },
  {
    code: 'SN',
    name: 'Sénégal',
    flag: 'https://flagcdn.com/w320/sn.png',
  },
  {
    code: 'BF',
    name: 'Burkina Faso',
    flag: 'https://flagcdn.com/w320/bf.png',
  },
  {
    code: 'ML',
    name: 'Mali',
    flag: 'https://flagcdn.com/w320/ml.png',
  },
  {
    code: 'BJ',
    name: 'Bénin',
    flag: 'https://flagcdn.com/w320/bj.png',
  },
])

const selectedCountry = ref<string>('CI') // Pays sélectionné par défaut

const selectCountry = (code: string) => {
  selectedCountry.value = code
  // Émettre l'événement pour le composant parent
  emit('country-selected', code)
}

const emit = defineEmits<{
  'country-selected': [country: string]
}>()
</script>
