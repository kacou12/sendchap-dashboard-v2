<template>
  <div class="min-w-[140px]">
    <div class="flex justify-between text-xs text-muted-foreground mb-1">
      <span>{{ formatDate(client.start_date) }}</span>
      <span class="font-medium text-foreground">{{ client.days_elapsed }}j</span>
    </div>
    <div class="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-300"
        :class="progressColor"
        :style="{ width: `${Math.min(client.progress, 100)}%` }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SavingsAccountClient } from '../../services/savings-account-type'

const props = defineProps<{ client: SavingsAccountClient }>()

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const progressColor = computed(() => {
  if (props.client.status === 'suspended') return 'bg-orange-400'
  if (props.client.progress >= 100) return 'bg-emerald-500'
  return 'bg-primary'
})
</script>
