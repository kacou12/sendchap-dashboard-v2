<template>
  <div class="flex items-center gap-4 py-2">
    <!-- Code pays -->
    <div class="w-8 text-sm font-semibold text-foreground">{{ countryCode }}</div>

    <!-- Nom du pays -->
    <div class="w-32 text-sm text-foreground">{{ countryName }}</div>

    <!-- Barre de progression -->
    <div class="flex-1">
      <CommonProgress :percentage="progressPercentage" :color="barColor" />
    </div>

    <!-- Montant et pourcentage -->
    <div class="w-28 text-right text-sm font-medium text-foreground">
      {{ amount }} ({{ percentage }})
    </div>
  </div>
</template>
<script setup lang="ts">
import CommonProgress from '../../../commonProgress.vue'

interface VolumeEurosCountryBarProps {
  /**
   * Code pays (FR, DE, GB, etc.)
   */
  countryCode: string
  /**
   * Nom du pays
   */
  countryName: string
  /**
   * Montant
   */
  amount: string
  /**
   * Pourcentage
   */
  percentage: string
  /**
   * Pourcentage pour la barre de progression
   */
  progressPercentage: number
  /**
   * Couleur de la barre de progression
   */
  barColor?: string
}

const props = withDefaults(defineProps<VolumeEurosCountryBarProps>(), {
  barColor: 'primary-50',
})
</script>
