<template>
  <div class="rounded-xl border border-neutral-70 bg-card p-6 transition-shadow hover:shadow-md">
    <!-- Header avec icône et variation -->
    <div class="mb-4 flex items-start justify-between">
      <!-- Icône -->
      <div :class="['flex h-12 w-12 items-center justify-center rounded-lg', iconBgColor]">
        <span :class="['text-2xl', iconColor]">{{ icon }}</span>
      </div>

      <!-- Variation -->
      <div v-if="showArrow" class="flex items-center gap-1">
        <svg
          v-if="variationValue! >= 0"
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
        <svg
          v-else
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
            d="M17 17L7 7M7 7H17M7 7V17"
          />
        </svg>
        <span class="text-sm font-medium" :class="variationClass">
          {{ variationText }}
        </span>
      </div>
    </div>

    <!-- Valeur principale -->
    <div class="mb-1 text-3xl font-bold text-foreground">
      {{ value }}
    </div>

    <!-- Titre -->
    <div class="mb-1 text-sm font-medium text-foreground">
      {{ title }}
    </div>

    <!-- Description -->
    <div v-if="description" class="text-xs text-muted-foreground">
      {{ description }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface StatCardProps {
  /**
   * Icône à afficher (emoji ou composant)
   */
  icon: string
  /**
   * Couleur de fond de l'icône
   */
  iconBgColor?: string
  /**
   * Couleur de l'icône
   */
  iconColor?: string
  /**
   * Valeur principale (grand nombre)
   */
  value: string | number
  /**
   * Titre de la statistique
   */
  title: string
  /**
   * Description/sous-titre
   */
  description?: string
  /**
   * Variation en pourcentage (ex: +12.5 ou -5.3)
   */
  variation?: number | string
  /**
   * Couleur de la variation (auto si non spécifiée)
   */
  variationColor?: string
}

const props = withDefaults(defineProps<StatCardProps>(), {
  iconBgColor: 'bg-primary-80',
  iconColor: 'text-primary-40',
  description: '',
  variation: undefined,
  variationColor: '',
})

const variationValue = computed(() => {
  if (props.variation === undefined) return null
  const val = typeof props.variation === 'number' ? props.variation : parseFloat(props.variation)
  return val
})

const variationText = computed(() => {
  if (variationValue.value === null) return ''
  const prefix = variationValue.value > 0 ? '+' : ''
  return `${prefix}${props.variation}${typeof props.variation === 'number' ? '%' : ''}`
})

const variationClass = computed(() => {
  if (props.variationColor) return props.variationColor
  if (variationValue.value === null) return 'text-neutral-40'
  return variationValue.value >= 0 ? 'text-success-500' : 'text-error-500'
})

const showArrow = computed(() => variationValue.value !== null)
</script>
