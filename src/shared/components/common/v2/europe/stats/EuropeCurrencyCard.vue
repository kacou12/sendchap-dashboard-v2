<script setup lang="ts">
import { computed } from 'vue'

interface EuropeCurrencyCardProps {
  amount: string
  currency: string
  variant?: 'eur' | 'gbp' | 'chf'
}

const props = withDefaults(defineProps<EuropeCurrencyCardProps>(), {
  variant: 'eur',
})

const variantClasses = computed(() => {
  if (props.variant === 'gbp') {
    return 'bg-purple-500/10 border border-purple-500/20 '
  }
  if (props.variant === 'chf') {
    return 'bg-amber-500/10 border border-amber-500/20 '
  }
  return 'bg-blue-500/10 border border-blue-500/20 '
})
const colorClasses = computed(() => {
  if (props.variant === 'gbp') {
    return 'text-purple-600'
  }
  if (props.variant === 'chf') {
    return 'text-amber-600'
  }
  return 'text-blue-600'
})
</script>

<template>
  <div :class="['rounded-lg p-4', variantClasses]">
    <div :class="['text-[20px] font-semibold', colorClasses]" class="text-clamp-base">
      {{ amount }}
    </div>
    <div class="mt-1 text-sm text-muted-foreground">{{ currency }}</div>
  </div>
</template>
