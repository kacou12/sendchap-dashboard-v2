<template>
  <div :class="['rounded-lg p-4', bgColor]">
    <div class="text-2xl font-bold text-foreground">{{ amount }}</div>
    <div class="mt-1 text-sm text-muted-foreground">{{ currency }}</div>
  </div>
</template>
<script setup lang="ts">
interface EuropeCurrencyCardProps {
  /**
   * Montant principal
   */
  amount: string
  /**
   * Code de la devise avec pourcentage
   */
  currency: string
  /**
   * Couleur de fond de la card
   */
  bgColor?: string
}

const props = withDefaults(defineProps<EuropeCurrencyCardProps>(), {
  bgColor: 'bg-indigo-100',
})
</script>
