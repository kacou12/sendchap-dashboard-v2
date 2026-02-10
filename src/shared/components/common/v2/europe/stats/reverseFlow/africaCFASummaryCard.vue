<script setup lang="ts">
interface AfricaCFASummaryCardProps {
  /**
   * Montant principal
   */
  amount: string
  /**
   * Description de la zone
   */
  description: string
  /**
   * Montant de détail
   */
  detail: string
  /**
   * Couleur de fond
   */
  bgColor?: string
}

const props = withDefaults(defineProps<AfricaCFASummaryCardProps>(), {
  bgColor: 'bg-teal-90',
})
</script>

<template>
  <div :class="['rounded-lg p-4', bgColor]">
    <div class="mb-2 text-2xl font-bold text-foreground">{{ amount }}</div>
    <div class="mb-1 text-xs text-muted-foreground">{{ description }}</div>
    <div class="text-sm font-medium text-foreground">{{ detail }}</div>
  </div>
</template>
