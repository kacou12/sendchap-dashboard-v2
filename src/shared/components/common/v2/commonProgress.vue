<template>
  <div class="relative h-2 w-full overflow-hidden rounded-full bg-neutral-70">
    <div
      :class="[
        barColorClass,
        'h-full transition-all duration-300 ease-in-out',
        rounded ? 'rounded-r-full' : '',
      ]"
      :style="progressStyle"
      role="progressbar"
      :aria-valuenow="progressPercentage"
      aria-valuemin="0"
      aria-valuemax="100"
    />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'

interface ProgressProps {
  /**
   * Pourcentage de progression (0-100)
   */
  percentage: number
  /**
   * Couleur de la barre de progression
   * @default 'primary-50'
   */
  color?: string
  /**
   * Arrondir le coin droit de la barre
   * @default false
   */
  rounded?: boolean
}

const props = withDefaults(defineProps<ProgressProps>(), {
  color: 'primary-50',
  rounded: false,
})

const progressPercentage = computed(() => {
  return Math.min(Math.max(props.percentage, 0), 100)
})

const progressStyle = computed(() => {
  return {
    width: `${progressPercentage.value}%`,
  }
})

const barColorClass = computed(() => {
  // Gestion des couleurs Tailwind personnalisées
  return `bg-${props.color}`
})
</script>
