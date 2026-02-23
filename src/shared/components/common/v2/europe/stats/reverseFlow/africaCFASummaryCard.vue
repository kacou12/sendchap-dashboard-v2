<script setup lang="ts">
import { computed } from 'vue'

interface AfricaCFASummaryCardProps {
  amount: string
  description: string
  detail: string
  variant?: 'uemoa' | 'cemac'
}

const props = withDefaults(defineProps<AfricaCFASummaryCardProps>(), {
  variant: 'uemoa',
})

const variantClasses = computed(() => {
  if (props.variant === 'cemac') {
    return 'bg-[#00bba7]/10 border-[#00bba7]/20 text-[#009689]'
  }
  return 'bg-[#00bc7d]/10 border-[#00bc7d]/20 text-[#009966]'
})
</script>

<template>
  <div :class="['rounded-lg p-4 border', variantClasses]">
    <div class="mb-1 text-clamp-sm font-semibold text-[1.125rem]">{{ amount }}</div>
    <div class="text-xs text-muted-foreground">{{ description }}</div>
    <div class="text-sm font-medium text-foreground">{{ detail }}</div>
  </div>
</template>
