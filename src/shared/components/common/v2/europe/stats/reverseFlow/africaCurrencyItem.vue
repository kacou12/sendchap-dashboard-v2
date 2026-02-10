<script setup lang="ts">
import { computed } from 'vue'
import CommonProgress from '../../../commonProgress.vue'

interface AfricaCurrencyItemProps {
  /**
   * Code de la devise (XOF, XAF, GHS, etc.)
   */
  currencyCode: string
  /**
   * Nom complet de la devise
   */
  currencyName: string
  /**
   * Zone géographique entre parenthèses
   */
  zone: string
  /**
   * Montant total
   */
  amount: string
  /**
   * Variation en pourcentage
   */
  variation: number
  /**
   * Pourcentage de la barre de progression
   */
  progressPercentage: number
}

const props = defineProps<AfricaCurrencyItemProps>()

const variationText = computed(() => {
  const prefix = props.variation > 0 ? '+' : ''
  return `${prefix}${props.variation}%`
})

const variationClass = computed(() => {
  return props.variation >= 0 ? 'text-success-500' : 'text-error-500'
})
</script>

<template>
  <div class="space-y-2 py-3">
    <!-- Ligne principale -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <span class="text-sm font-bold text-foreground">{{ currencyCode }}</span>
        <span class="text-sm text-foreground">{{ currencyName }}</span>
        <span class="text-xs text-muted-foreground">({{ zone }})</span>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-base font-semibold text-foreground">{{ amount }}</span>
        <div class="w-16 text-right text-sm font-medium" :class="variationClass">
          {{ variationText }}
        </div>
      </div>
    </div>

    <!-- Barre de progression -->
    <div class="flex items-center gap-3">
      <div class="flex-1">
        <CommonProgress :percentage="progressPercentage" />
      </div>
      <div class="w-12 text-right text-xs text-muted-foreground">{{ progressPercentage }}%</div>
    </div>
  </div>
</template>
