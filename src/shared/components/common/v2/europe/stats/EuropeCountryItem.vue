<template>
  <div class="space-y-2">
    <!-- Ligne principale : drapeau, pays, devise, montant, variation -->
    <div class="flex items-center justify-between">
      <!-- Gauche : Drapeau + Pays + Devise -->
      <div class="flex items-center gap-3">
        <span class="text-2xl">{{ flag }}</span>
        <div class="flex items-center gap-2">
          <span class="text-sm font-medium text-foreground">{{ country }}</span>
          <span class="text-xs text-muted-foreground">({{ currency }})</span>
        </div>
      </div>

      <!-- Droite : Montant + Variation -->
      <div class="flex items-center gap-3">
        <div class="text-right">
          <div class="text-base font-semibold text-foreground">{{ amount }}</div>
          <div class="text-xs text-muted-foreground">{{ transactions }}</div>
        </div>
        <div class="w-16 text-right text-sm font-medium" :class="variationClass">
          {{ variationText }}
        </div>
      </div>
    </div>

    <!-- Barre de progression + Pourcentage -->
    <div class="flex items-center gap-3">
      <div class="flex-1">
        <CommonProgress :percentage="progressPercentage" />
      </div>
      <div class="w-12 text-right text-xs text-muted-foreground">{{ progressPercentage }}%</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import CommonProgress from '../../commonProgress.vue'

interface EuropeCountryItemProps {
  /**
   * Drapeau du pays (emoji)
   */
  flag: string
  /**
   * Nom du pays
   */
  country: string
  /**
   * Code de la devise (EUR, GBP, CHF)
   */
  currency: string
  /**
   * Montant principal
   */
  amount: string
  /**
   * Nombre de transactions
   */
  transactions: string
  /**
   * Variation en pourcentage
   */
  variation: number
  /**
   * Pourcentage pour la barre de progression
   */
  progressPercentage: number
}

const props = defineProps<EuropeCountryItemProps>()

const variationText = computed(() => {
  const prefix = props.variation > 0 ? '+' : ''
  return `${prefix}${props.variation}%`
})

const variationClass = computed(() => {
  return props.variation >= 0 ? 'text-success-500' : 'text-error-500'
})
</script>
