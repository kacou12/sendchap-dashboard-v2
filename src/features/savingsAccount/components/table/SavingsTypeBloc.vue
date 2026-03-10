<template>
  <div class="min-w-[130px]">
    <span
      class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border"
      :style="typeStyle"
    >
      {{ type.name }}
    </span>
    <p class="text-xs text-muted-foreground mt-0.5">
      Taux annuel: {{ type.annual_rate }}% ({{ type.duration }}j)
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SavingsAccountType } from '../../services/savings-account-type'

const props = defineProps<{ type: SavingsAccountType }>()

const colorMap: Record<number, { bg: string; text: string; border: string }> = {
  30: { bg: '#f3f0ff', text: '#7c3aed', border: '#ddd6fe' },
  60: { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' },
  90: { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
  180: { bg: '#fff7ed', text: '#ea580c', border: '#fed7aa' },
  365: { bg: '#fdf4ff', text: '#9333ea', border: '#f3e8ff' },
}

const typeStyle = computed(() => {
  const colors = colorMap[props.type.duration] ?? colorMap[30]!
  return {
    backgroundColor: colors.bg,
    color: colors.text,
    borderColor: colors.border,
  }
})
</script>
