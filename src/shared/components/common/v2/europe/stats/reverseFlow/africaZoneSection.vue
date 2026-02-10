<template>
  <div class="rounded-xl border border-neutral-70 bg-card p-6">
    <!-- En-tête de la zone -->
    <div class="mb-4 flex items-start justify-between">
      <div class="flex items-center gap-2">
        <span class="text-lg">🌍</span>
        <div>
          <div class="flex items-center gap-2">
            <span class="text-base font-semibold text-foreground">{{ zoneName }}</span>
            <span class="text-sm text-muted-foreground">({{ zoneCode }})</span>
          </div>
        </div>
        <span class="ml-2 rounded bg-neutral-80 px-2 py-0.5 text-xs font-medium text-neutral-30">
          {{ currencyCode }}
        </span>
      </div>

      <div class="flex items-center gap-3">
        <div class="text-right">
          <div class="text-lg font-bold text-foreground">{{ totalAmount }}</div>
        </div>
        <div class="w-16 text-right text-sm font-medium" :class="variationClass">
          {{ variationText }}
        </div>
      </div>
    </div>

    <!-- Barre de progression -->
    <div class="mb-4 flex items-center gap-3">
      <div class="flex-1">
        <CommonProgress :percentage="progressPercentage" />
      </div>
      <div class="w-12 text-right text-xs text-muted-foreground">{{ progressPercentage }}%</div>
    </div>

    <!-- Liste des pays en 2 colonnes -->
    <div class="grid grid-cols-2 gap-x-8 gap-y-2">
      <div class="space-y-2">
        <div
          v-for="(country, index) in leftColumn"
          :key="index"
          class="flex items-center justify-between"
        >
          <div class="flex items-center gap-2">
            <span class="text-base">{{ country.flag }}</span>
            <span class="text-sm text-foreground">{{ country.name }}</span>
          </div>
          <span class="text-sm text-muted-foreground"
            >{{ country.amount }} ({{ country.percentage }})</span
          >
        </div>
      </div>
      <div class="space-y-2">
        <div
          v-for="(country, index) in rightColumn"
          :key="index"
          class="flex items-center justify-between"
        >
          <div class="flex items-center gap-2">
            <span class="text-base">{{ country.flag }}</span>
            <span class="text-sm text-foreground">{{ country.name }}</span>
          </div>
          <span class="text-sm text-muted-foreground"
            >{{ country.amount }} ({{ country.percentage }})</span
          >
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import CommonProgress from '../../../commonProgress.vue'

interface CountryDetail {
  flag: string
  name: string
  amount: string
  percentage: string
}

interface AfricaZoneSectionProps {
  /**
   * Nom de la zone (ex: "Afrique de l'Ouest")
   */
  zoneName: string
  /**
   * Code de zone entre parenthèses (ex: "UEMOA")
   */
  zoneCode: string
  /**
   * Code de la devise (ex: "XOF")
   */
  currencyCode: string
  /**
   * Montant total pour cette zone
   */
  totalAmount: string
  /**
   * Variation en pourcentage
   */
  variation: number
  /**
   * Pourcentage de la barre de progression
   */
  progressPercentage: number
  /**
   * Liste des pays de la zone (2 colonnes)
   */
  countries: CountryDetail[]
}

const props = defineProps<AfricaZoneSectionProps>()

const variationText = computed(() => {
  const prefix = props.variation > 0 ? '+' : ''
  return `${prefix}${props.variation}%`
})

const variationClass = computed(() => {
  return props.variation >= 0 ? 'text-success-500' : 'text-error-500'
})

// Diviser les pays en deux colonnes
const leftColumn = computed(() => {
  return props.countries.slice(0, Math.ceil(props.countries.length / 2))
})

const rightColumn = computed(() => {
  return props.countries.slice(Math.ceil(props.countries.length / 2))
})
</script>
