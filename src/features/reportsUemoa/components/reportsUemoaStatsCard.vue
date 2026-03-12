<template>
  <article class="cardContainer border rounded-xl p-5 bg-white flex items-start gap-3">
    <!-- Icon -->
    <div class="p-2.5 rounded-xl shrink-0" :style="{ backgroundColor: iconBg }">
      <component :is="icon" class="w-5 h-5" :style="{ color: iconColor }" />
    </div>

    <!-- Content -->
    <div class="flex-1 min-w-0 space-y-1">
      <p class="text-xs text-muted-foreground">{{ label }}</p>
      <p class="text-xl font-bold text-foreground leading-tight">{{ value }}</p>
      <div class="flex items-center gap-1.5">
        <span
          v-if="evolution !== undefined"
          class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-xs font-medium border"
          :style="evolutionStyle"
        >
          <TrendingUp v-if="(evolution ?? 0) >= 0" class="w-3 h-3" />
          <TrendingDown v-else class="w-3 h-3" />
          {{ (evolution ?? 0) >= 0 ? '+' : '' }}{{ evolution?.toFixed(1) }}%
        </span>
        <span v-if="subtitle" class="text-xs text-muted-foreground">{{ subtitle }}</span>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

const props = defineProps<{
  icon: Component
  iconBg: string
  iconColor: string
  label: string
  value: string
  evolution?: number
  subtitle?: string
}>()

const evolutionStyle = computed(() => {
  const isPositive = (props.evolution ?? 0) >= 0
  return isPositive
    ? { backgroundColor: '#E9F9F3', color: '#00bc7d', borderColor: '#D1EEE4' }
    : { backgroundColor: '#FFCDD2', color: '#D32F2F', borderColor: '#FF9E80' }
})
</script>
