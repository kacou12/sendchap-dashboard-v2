<template>
  <div class="space-y-6">
    <!-- Section montant total et variation -->
    <div>
      <div class="mb-2 text-4xl font-bold text-foreground">{{ currentData.totalAmount }}</div>
      <div class="flex items-center gap-2">
        <svg
          v-if="currentData.variation >= 0"
          class="h-4 w-4"
          :class="variationClass"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M7 17L17 7M17 7H7M17 7V17"
          />
        </svg>
        <span class="text-sm font-medium" :class="variationClass">
          {{ variationText }} vs mois dernier
        </span>
      </div>
    </div>

    <!-- Légende des devises -->
    <div class="flex items-center gap-6">
      <div
        v-for="(currency, index) in currentData.currencies"
        :key="index"
        class="flex items-center gap-2"
      >
        <div class="h-2 w-2 rounded-full" :style="{ backgroundColor: currency.color }"></div>
        <span class="text-sm font-medium text-foreground">{{ currency.code }}</span>
        <span class="text-sm text-muted-foreground">{{ currency.amount }}</span>
      </div>
    </div>

    <!-- Zone de graphique (placeholder) -->
    <div class="relative h-64 rounded-lg bg-gradient-to-b from-indigo-50/30 to-transparent">
      <!-- Axe Y (labels) -->
      <div
        class="absolute left-0 top-0 flex h-full flex-col justify-between py-4 text-xs text-muted-foreground"
      >
        <span>1000K</span>
        <span>750K</span>
        <span>500K</span>
        <span>250K</span>
        <span>0K</span>
      </div>

      <!-- Zone du graphique simulé -->
      <div class="ml-12 flex h-full items-end justify-between px-4">
        <div
          v-for="(date, index) in currentData.chartDates"
          :key="index"
          class="flex flex-1 flex-col items-center"
        >
          <!-- Lignes simulées du graphique -->
          <div class="mb-2 w-full" :style="{ height: `${50 + Math.random() * 50}%` }">
            <div
              class="h-full w-full rounded-t-sm bg-gradient-to-t from-indigo-200/50 to-indigo-300/30"
            ></div>
          </div>
        </div>
      </div>

      <!-- Axe X (dates) -->
      <div class="ml-12 mt-2 flex justify-between px-4 text-xs text-muted-foreground">
        <span v-for="(date, index) in currentData.chartDates" :key="index">
          {{ date }}
        </span>
      </div>

      <!-- Note pour le graphique -->
      <div class="mt-4 text-center text-xs text-muted-foreground">
        📊 Remplacez cette zone par votre bibliothèque de graphiques (Chart.js, Recharts, etc.)
      </div>
    </div>

    <!-- Répartition par pays source -->
    <div>
      <h3 class="mb-4 text-base font-semibold text-foreground">Répartition par pays source</h3>
      <div class="space-y-1">
        <VolumeEurosCountryBar
          v-for="(country, index) in currentData.countries"
          :key="index"
          :country-code="country.countryCode"
          :country-name="country.countryName"
          :amount="country.amount"
          :percentage="country.percentage"
          :progress-percentage="country.progressPercentage"
          :bar-color="country.barColor"
        />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import VolumeEurosCountryBar from './volumeEurosCountryBar.vue'

interface CurrencyTotal {
  code: string
  amount: string
  color: string
}

interface CountryData {
  countryCode: string
  countryName: string
  amount: string
  percentage: string
  progressPercentage: number
  barColor: string
}

interface VolumeEurosContentProps {
  /**
   * Période sélectionnée (7, 15, 30)
   */
  selectedPeriod: string
}

const props = defineProps<VolumeEurosContentProps>()

// Données simulées pour différentes périodes
const periodData = {
  '7': {
    totalAmount: '8.5M',
    variation: 8.3,
    currencies: [
      { code: 'EUR', amount: '5.8M', color: '#3b82f6' },
      { code: 'GBP', amount: '1.5M', color: '#a855f7' },
      { code: 'CHF', amount: '1.2M', color: '#10b981' },
    ],
    countries: [
      {
        countryCode: 'FR',
        countryName: 'France',
        amount: '3.8M',
        percentage: '45%',
        progressPercentage: 45,
        barColor: 'indigo-50',
      },
      {
        countryCode: 'DE',
        countryName: 'Allemagne',
        amount: '2.0M',
        percentage: '23%',
        progressPercentage: 23,
        barColor: 'indigo-50',
      },
      {
        countryCode: 'GB',
        countryName: 'Royaume-Uni',
        amount: '1.5M',
        percentage: '18%',
        progressPercentage: 18,
        barColor: 'primary-50',
      },
      {
        countryCode: 'BE',
        countryName: 'Belgique',
        amount: '0.7M',
        percentage: '8%',
        progressPercentage: 8,
        barColor: 'amber-50',
      },
      {
        countryCode: 'IT',
        countryName: 'Italie',
        amount: '0.3M',
        percentage: '4%',
        progressPercentage: 4,
        barColor: 'teal-50',
      },
      {
        countryCode: 'CH',
        countryName: 'Suisse',
        amount: '0.2M',
        percentage: '2%',
        progressPercentage: 2,
        barColor: 'coral-50',
      },
    ],
    chartDates: ['Jan 1', 'Jan 2', 'Jan 3', 'Jan 4', 'Jan 5', 'Jan 6', 'Jan 7'],
  },
  '15': {
    totalAmount: '12.4M',
    variation: 12.5,
    currencies: [
      { code: 'EUR', amount: '8.2M', color: '#3b82f6' },
      { code: 'GBP', amount: '1.7M', color: '#a855f7' },
      { code: 'CHF', amount: '0.8M', color: '#10b981' },
    ],
    countries: [
      {
        countryCode: 'FR',
        countryName: 'France',
        amount: '5.2M',
        percentage: '42%',
        progressPercentage: 42,
        barColor: 'indigo-50',
      },
      {
        countryCode: 'DE',
        countryName: 'Allemagne',
        amount: '2.2M',
        percentage: '18%',
        progressPercentage: 18,
        barColor: 'indigo-50',
      },
      {
        countryCode: 'GB',
        countryName: 'Royaume-Uni',
        amount: '1.9M',
        percentage: '16%',
        progressPercentage: 16,
        barColor: 'primary-50',
      },
      {
        countryCode: 'BE',
        countryName: 'Belgique',
        amount: '1.1M',
        percentage: '9%',
        progressPercentage: 9,
        barColor: 'amber-50',
      },
      {
        countryCode: 'IT',
        countryName: 'Italie',
        amount: '1.0M',
        percentage: '8%',
        progressPercentage: 8,
        barColor: 'teal-50',
      },
      {
        countryCode: 'CH',
        countryName: 'Suisse',
        amount: '0.6M',
        percentage: '5%',
        progressPercentage: 5,
        barColor: 'coral-50',
      },
      {
        countryCode: 'ES',
        countryName: 'Espagne',
        amount: '0.4M',
        percentage: '2%',
        progressPercentage: 2,
        barColor: 'indigo-70',
      },
    ],
    chartDates: [
      'Jan 1',
      'Jan 2',
      'Jan 3',
      'Jan 4',
      'Jan 5',
      'Jan 6',
      'Jan 7',
      'Jan 8',
      'Jan 9',
      'Jan 11',
      'Jan 13',
      'Jan 15',
    ],
  },
  '30': {
    totalAmount: '18.7M',
    variation: 18.2,
    currencies: [
      { code: 'EUR', amount: '12.5M', color: '#3b82f6' },
      { code: 'GBP', amount: '3.8M', color: '#a855f7' },
      { code: 'CHF', amount: '2.4M', color: '#10b981' },
    ],
    countries: [
      {
        countryCode: 'FR',
        countryName: 'France',
        amount: '7.8M',
        percentage: '42%',
        progressPercentage: 42,
        barColor: 'indigo-50',
      },
      {
        countryCode: 'DE',
        countryName: 'Allemagne',
        amount: '3.4M',
        percentage: '18%',
        progressPercentage: 18,
        barColor: 'indigo-50',
      },
      {
        countryCode: 'GB',
        countryName: 'Royaume-Uni',
        amount: '3.0M',
        percentage: '16%',
        progressPercentage: 16,
        barColor: 'primary-50',
      },
      {
        countryCode: 'BE',
        countryName: 'Belgique',
        amount: '1.7M',
        percentage: '9%',
        progressPercentage: 9,
        barColor: 'amber-50',
      },
      {
        countryCode: 'IT',
        countryName: 'Italie',
        amount: '1.5M',
        percentage: '8%',
        progressPercentage: 8,
        barColor: 'teal-50',
      },
      {
        countryCode: 'CH',
        countryName: 'Suisse',
        amount: '0.9M',
        percentage: '5%',
        progressPercentage: 5,
        barColor: 'coral-50',
      },
      {
        countryCode: 'ES',
        countryName: 'Espagne',
        amount: '0.4M',
        percentage: '2%',
        progressPercentage: 2,
        barColor: 'indigo-70',
      },
    ],
    chartDates: ['Jan 1', 'Jan 5', 'Jan 10', 'Jan 15', 'Jan 20', 'Jan 25', 'Jan 30'],
  },
}

const currentData = computed(() => {
  return periodData[props.selectedPeriod as keyof typeof periodData] || periodData['15']
})

const variationText = computed(() => {
  const prefix = currentData.value.variation > 0 ? '+' : ''
  return `${prefix}${currentData.value.variation}%`
})

const variationClass = computed(() => {
  return currentData.value.variation >= 0 ? 'text-success-500' : 'text-error-500'
})
</script>
