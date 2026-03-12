<template>
  <article class="cardContainer border rounded-xl bg-white p-5 space-y-4">
    <!-- Header: flag + country + status -->
    <div class="flex items-start justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <img
          :src="getFlagUrl(country.country_code)"
          :alt="country.country_name"
          class="w-6 h-4 object-cover"
        />
        <div>
          <p class="text-sm font-bold text-foreground">{{ country.country_name }}</p>
          <p class="text-xs text-muted-foreground">{{ country.networks.length }} reseaux actifs</p>
        </div>
      </div>
      <span
        class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border"
        :style="statusConfig.style"
      >
        {{ statusConfig.name }}
      </span>
    </div>

    <!-- Balance + progress bar -->
    <div class="space-y-1.5">
      <div class="flex items-center justify-between">
        <span class="text-xs text-muted-foreground">Solde disponible</span>
        <span class="text-sm font-bold text-foreground">{{ formatM(country.balance) }} XOF</span>
      </div>

      <!-- Progress bar -->
      <div class="relative h-2 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-500"
          :style="{ width: `${progressPercent}%`, backgroundColor: statusConfig.barColor }"
        />
      </div>

      <div class="flex justify-between text-[10px] text-muted-foreground">
        <span>Min: {{ formatM(country.balance_min) }}</span>
        <span>Max: {{ formatM(country.balance_max) }}</span>
      </div>
    </div>

    <!-- Entrées / Sorties / Net -->
    <div class="rounded-lg bg-gray-50 grid grid-cols-3 divide-x divide-gray-200">
      <div class="px-3 py-2 text-center">
        <p class="text-[10px] text-muted-foreground mb-0.5">Entrees</p>
        <p class="text-xs font-bold text-purple-600 flex items-center justify-center gap-0.5">
          <ArrowDownLeft class="w-3 h-3" />
          {{ formatM(country.entries_24h) }}
        </p>
      </div>
      <div class="px-3 py-2 text-center">
        <p class="text-[10px] text-muted-foreground mb-0.5">Sorties</p>
        <p class="text-xs font-bold text-purple-600 flex items-center justify-center gap-0.5">
          <ArrowUpRight class="w-3 h-3" />
          {{ formatM(country.exits_24h) }}
        </p>
      </div>
      <div class="px-3 py-2 text-center">
        <p class="text-[10px] text-muted-foreground mb-0.5">Net</p>
        <p
          class="text-xs font-bold flex items-center justify-center gap-0.5"
          :class="net >= 0 ? 'text-emerald-600' : 'text-red-500'"
        >
          <TrendingUp class="w-3 h-3" />
          {{ net >= 0 ? '+' : '' }}{{ formatM(net) }}
        </p>
      </div>
    </div>

    <!-- Réseaux -->
    <div class="space-y-1">
      <p class="text-xs font-medium text-muted-foreground">Reseaux</p>
      <ul class="space-y-1">
        <li
          v-for="network in country.networks"
          :key="network.name"
          class="flex items-center justify-between text-xs"
        >
          <span class="text-foreground">{{ network.name }}</span>
          <div class="flex items-center gap-1.5">
            <span class="text-muted-foreground font-medium">{{ formatM(network.balance) }}</span>
            <span
              class="w-2 h-2 rounded-full"
              :class="network.is_active ? 'bg-emerald-500' : 'bg-amber-400'"
            />
          </div>
        </li>
      </ul>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-2 pt-1">
      <WalletDepositModal :country="country" @done="emit('deposit', $event)" />
      <WalletWithdrawModal :country="country" @done="emit('withdraw', $event)" />
      <button
        class="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-muted-foreground hover:bg-gray-50 transition-colors shrink-0"
        title="Historique"
      >
        <History class="w-4 h-4" />
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowDownLeft, ArrowUpRight, TrendingUp, History } from 'lucide-vue-next'
import WalletDepositModal from './modals/WalletDepositModal.vue'
import WalletWithdrawModal from './modals/WalletWithdrawModal.vue'
import { WALLET_STATUS_CONFIG, getFlagUrl } from '../services/wallet-uemoa-constants'
import type { WalletCountry } from '../services/wallet-uemoa-type'

const props = defineProps<{ country: WalletCountry }>()
const emit = defineEmits<{ deposit: [amount: number]; withdraw: [amount: number] }>()

const statusConfig = computed(() => {
  const cfg = WALLET_STATUS_CONFIG[props.country.status]
  const barColorMap = { normal: '#22c55e', attention: '#f97316', critique: '#ef4444' }
  return {
    name: cfg.name,
    barColor: barColorMap[props.country.status],
    style: {
      backgroundColor: cfg.color,
      color: cfg.textColor,
      borderColor: cfg.border,
    },
  }
})

const net = computed(() => props.country.entries_24h - props.country.exits_24h)

const progressPercent = computed(() => {
  const { balance, balance_min, balance_max } = props.country
  const pct = ((balance - balance_min) / (balance_max - balance_min)) * 100
  return Math.min(100, Math.max(0, pct))
})

function formatM(value: number): string {
  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  if (abs >= 1_000_000_000) return `${sign}${(abs / 1_000_000_000).toFixed(2)} Mrd`
  if (abs >= 1_000_000) return `${sign}${Math.round(abs / 1_000_000)}M`
  return `${sign}${new Intl.NumberFormat('fr-FR').format(abs)}`
}
</script>
