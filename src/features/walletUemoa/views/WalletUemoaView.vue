<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
      <div class="space-y-0.5">
        <h1 class="text-xl font-bold font-merriweathersans">Portefeuilles</h1>
        <p class="text-sm text-muted-foreground">Gestion de la liquidite par pays - Zone UEMOA</p>
      </div>
      <button
        class="flex items-center gap-1.5 px-3 h-9 rounded-lg border border-input bg-white text-sm text-foreground hover:bg-gray-50 transition-colors"
        @click="onRefresh"
      >
        <RefreshCw class="w-4 h-4" :class="isRefreshing ? 'animate-spin' : ''" />
        Actualiser
      </button>
    </header>

    <!-- Stats cards -->
    <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <UemoaStatsCard title="Solde total" :value="formatCompact(stats.total_balance) + ' XOF'" icon-bg-color="bg-emerald-500/10">
        <template #icon><Wallet :size="20" class="text-emerald-600" /></template>
      </UemoaStatsCard>
      <UemoaStatsCard title="Entrees (24h)" :value="formatCompact(stats.entries_24h)" icon-bg-color="bg-purple-500/10">
        <template #icon><ArrowDownLeft :size="20" class="text-purple-600" /></template>
      </UemoaStatsCard>
      <UemoaStatsCard title="Sorties (24h)" :value="formatCompact(stats.exits_24h)" icon-bg-color="bg-purple-500/10">
        <template #icon><ArrowUpRight :size="20" class="text-purple-600" /></template>
      </UemoaStatsCard>
      <UemoaStatsCard title="Alertes" :value="stats.alerts_count" icon-bg-color="bg-amber-500/10">
        <template #icon><AlertTriangle :size="20" class="text-amber-500" /></template>
      </UemoaStatsCard>
    </section>

    <!-- Status filter -->
    <section class="bg-white border rounded-xl p-3 flex items-center gap-3">
      <CommonSelect
        v-model="statusFilter"
        title="Tous les statuts"
        border-color="border-neutral-60"
        :elements="WALLET_STATUS_FILTER_OPTIONS"
      />
    </section>

    <!-- Country cards grid -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <WalletUemoaCountryCard
        v-for="country in filteredCountries"
        :key="country.country_code"
        :country="country"
        @deposit="onDeposit(country, $event)"
        @withdraw="onWithdraw(country, $event)"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { RefreshCw, Wallet, ArrowDownLeft, ArrowUpRight, AlertTriangle } from 'lucide-vue-next'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import WalletUemoaCountryCard from '../components/WalletUemoaCountryCard.vue'
import {
  WALLET_UEMOA_STATS_MOCK,
  WALLET_UEMOA_COUNTRIES_MOCK,
  WALLET_STATUS_FILTER_OPTIONS,
} from '../services/wallet-uemoa-constants'
import type { WalletCountry, WalletStats } from '../services/wallet-uemoa-type'

const isRefreshing = ref(false)
const statusFilter = ref('all')

const stats = reactive<WalletStats>({ ...WALLET_UEMOA_STATS_MOCK })
const countries = reactive<WalletCountry[]>(WALLET_UEMOA_COUNTRIES_MOCK.map((c) => ({ ...c })))

const filteredCountries = computed(() => {
  if (statusFilter.value === 'all') return countries
  return countries.filter((c) => c.status === statusFilter.value)
})

function formatCompact(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)} Mrd`
  if (value >= 1_000_000) return `${Math.round(value / 1_000_000)} M`
  return new Intl.NumberFormat('fr-FR').format(value)
}

function onRefresh() {
  isRefreshing.value = true
  setTimeout(() => (isRefreshing.value = false), 800)
  // TODO: fetch real data
}

function onDeposit(country: WalletCountry, amount: number) {
  country.balance += amount
  stats.entries_24h += amount
  // TODO: call API
}

function onWithdraw(country: WalletCountry, amount: number) {
  country.balance -= amount
  stats.exits_24h += amount
  // TODO: call API
}
</script>
