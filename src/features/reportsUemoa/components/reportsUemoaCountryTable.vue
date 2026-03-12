<template>
  <div class="cardContainer border rounded-xl p-5 bg-white">
    <!-- Header -->
    <div class="flex items-center gap-2 mb-1">
      <span
        class="w-2 h-2 rounded-full shrink-0"
        :class="type === 'collect' ? 'bg-green-500' : 'bg-blue-500'"
      />
      <h2 class="text-sm font-semibold text-foreground">{{ title }}</h2>
    </div>
    <p class="text-xs text-muted-foreground mb-4 ml-4">{{ subtitle }}</p>

    <!-- Rows -->
    <ul class="space-y-2">
      <li
        v-for="country in countries"
        :key="country.country_name"
        class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2.5"
      >
        <span class="text-sm font-medium text-foreground">{{ country.country_name }}</span>

        <div class="flex items-center gap-3 text-right">
          <div class="text-right">
            <p class="text-sm font-bold text-foreground">{{ formatAmount(country.amount) }}</p>
            <p class="text-xs text-muted-foreground">{{ formatTx(country.transactions) }} tx</p>
          </div>
          <span
            class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-xs font-medium border min-w-[60px] justify-center"
            :style="evolutionStyle(country.evolution)"
          >
            <TrendingUp v-if="country.evolution >= 0" class="w-3 h-3" />
            <TrendingDown v-else class="w-3 h-3" />
            {{ country.evolution >= 0 ? '+' : '' }}{{ country.evolution.toFixed(1) }}%
          </span>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { TrendingUp, TrendingDown } from 'lucide-vue-next'
import type { ReportsUemoaCountryStats } from '../services/reports-uemoa-type'

defineProps<{
  type: 'collect' | 'transfer'
  title: string
  subtitle: string
  countries: ReportsUemoaCountryStats[]
}>()

function formatAmount(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(1)} Mrd`
  }
  if (amount >= 1_000_000) {
    return `${Math.round(amount / 1_000_000)} M`
  }
  return new Intl.NumberFormat('fr-FR').format(amount)
}

function formatTx(count: number): string {
  return new Intl.NumberFormat('fr-FR').format(count)
}

function evolutionStyle(evolution: number) {
  return evolution >= 0
    ? { backgroundColor: '#E9F9F3', color: '#00bc7d', borderColor: '#D1EEE4' }
    : { backgroundColor: '#FFCDD2', color: '#D32F2F', borderColor: '#FF9E80' }
}
</script>
