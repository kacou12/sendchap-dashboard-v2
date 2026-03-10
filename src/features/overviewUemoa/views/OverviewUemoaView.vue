<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="space-y-0.5">
      <h1 class="text-xl font-bold font-merriweathersans">Tableau de Bord Afrique de l'Ouest</h1>
      <p class="text-sm text-muted-foreground">Transferts inter-réseaux UEMOA - Mobile Money</p>
    </header>

    <!-- Period filter -->
    <section>
      <PeriodFilterDates @change="onPeriodChange" />
    </section>

    <!-- Stats globales -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Volume Total Collecte -->
      <article
        class="cardContainer border rounded-xl p-5 bg-white flex flex-col md:flex-row gap-2 items-center"
      >
        <div class="p-3 rounded-xl bg-purple-500/10">
          <ArrowDownLeft class="w-5 h-5 text-purple-600" />
        </div>

        <div class="flex-1 flex flex-col space-y-1">
          <div class="flex items-center gap-2 text-muted-foreground text-sm">
            Volume Total Collecte
          </div>
          <p class="text-2xl font-bold text-foreground">
            {{ formatAmount(overviewData.total_collect) }} XOF
          </p>
        </div>

        <div class="flex flex-col space-y-1">
          <div
            class="flex p-0.5 rounded-full text-xs font-medium border items-center gap-1 justify-center"
            :style="evolutionStyle(overviewData.collect_evolution)"
          >
            <TrendingUp class="w-4 h-4" />
            <span>
              {{ overviewData.collect_evolution >= 0 ? '+' : ''
              }}{{ overviewData.collect_evolution.toFixed(1) }}%
            </span>
          </div>
          <p class="text-xs text-muted-foreground">vs periode prec.</p>
        </div>
      </article>

      <!-- Volume Total Transfert -->
      <article
        class="cardContainer border rounded-xl p-5 bg-white flex flex-col md:flex-row gap-2 items-center"
      >
        <div class="p-3 rounded-xl bg-purple-500/10">
          <ArrowUpRight class="w-5 h-5 text-purple-600" />
        </div>

        <div class="flex-1 flex flex-col space-y-1">
          <div class="flex items-center gap-2 text-muted-foreground text-sm">
            Volume Total Transfert
          </div>
          <p class="text-2xl font-bold text-foreground">
            {{ formatAmount(overviewData.total_transfer) }} XOF
          </p>
        </div>

        <div class="flex flex-col space-y-1">
          <div
            class="flex p-0.5 rounded-full text-xs font-medium border items-center gap-1 justify-center"
            :style="evolutionStyle(overviewData.transfer_evolution)"
          >
            <TrendingUp class="w-4 h-4" />
            <span>
              {{ overviewData.transfer_evolution >= 0 ? '+' : ''
              }}{{ overviewData.transfer_evolution.toFixed(1) }}%
            </span>
          </div>
          <p class="text-xs text-muted-foreground">vs periode prec.</p>
        </div>
      </article>
    </section>

    <!-- Repartition par Pays -->
    <section class="space-y-3 cardContainer">
      <div>
        <div class="flex items-center gap-2">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 3h18v18H3V3zm4 4v10m5-10v10m5-10v10"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <h2 class="text-sm font-semibold text-foreground">Repartition par Pays</h2>
        </div>
        <p class="text-xs text-muted-foreground mt-0.5 ml-6">
          Volume de collecte et transfert par pays - Zone UEMOA
        </p>
      </div>

      <OverviewUemoaCountryTable :countries="overviewData.countries" :is-loading="isLoading" />

      <!-- Volume par Reseau + Top Corridors -->
    </section>
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <OverviewUemoaVolumeReseau />
      <OverviewUemoaTopCorridors />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ArrowDownLeft, ArrowUpRight, TrendingUp } from 'lucide-vue-next'
import type { DateRange } from 'reka-ui'
import PeriodFilterDates from '@/shared/components/common/commonPeriodFilterDates.vue'
import OverviewUemoaCountryTable from '../components/overviewUemoaCountryTable.vue'
import OverviewUemoaVolumeReseau from '../components/overviewUemoaVolumeReseau.vue'
import OverviewUemoaTopCorridors from '../components/overviewUemoaTopCorridors.vue'
import type { OverviewUemoaStats } from '../services/overview-uemoa-type'

const isLoading = ref(false)

const overviewData = reactive<OverviewUemoaStats>({
  total_collect: 14_340_000_000,
  total_transfer: 14_440_000_000,
  collect_evolution: 12.4,
  transfer_evolution: 11.8,
  countries: [
    {
      country_code: 'SN',
      country_name: 'Senegal',
      collect_amount: 4_060_000_000,
      transfer_amount: 4_110_000_000,
      transaction_count: 34609,
      evolution: 14.2,
    },
    {
      country_code: 'CI',
      country_name: "Cote d'Ivoire",
      collect_amount: 3_970_000_000,
      transfer_amount: 3_920_000_000,
      transaction_count: 39150,
      evolution: 20.3,
    },
    {
      country_code: 'ML',
      country_name: 'Mali',
      collect_amount: 2_220_000_000,
      transfer_amount: 2_190_000_000,
      transaction_count: 22914,
      evolution: 7.5,
    },
    {
      country_code: 'BF',
      country_name: 'Burkina Faso',
      collect_amount: 1_430_000_000,
      transfer_amount: 1_490_000_000,
      transaction_count: 16397,
      evolution: 10.6,
    },
    {
      country_code: 'BJ',
      country_name: 'Benin',
      collect_amount: 1_040_000_000,
      transfer_amount: 1_070_000_000,
      transaction_count: 12027,
      evolution: 17.9,
    },
    {
      country_code: 'TG',
      country_name: 'Togo',
      collect_amount: 789_000_000,
      transfer_amount: 808_000_000,
      transaction_count: 8978,
      evolution: 13.5,
    },
    {
      country_code: 'NE',
      country_name: 'Niger',
      collect_amount: 570_000_000,
      transfer_amount: 580_000_000,
      transaction_count: 6242,
      evolution: 6.6,
    },
    {
      country_code: 'GW',
      country_name: 'Guinee-Bissau',
      collect_amount: 261_000_000,
      transfer_amount: 271_000_000,
      transaction_count: 3430,
      evolution: 23.7,
    },
  ],
})

function onPeriodChange(dates: DateRange | null) {
  if (!dates?.start || !dates?.end) return
  const startDate = dates.start.toDate('Africa/Abidjan')
  const endDate = dates.end.toDate('Africa/Abidjan')
  startDate.setHours(0, 0, 0, 0)
  endDate.setHours(23, 59, 59, 59)
  // TODO: fetch data with startDate.toISOString(), endDate.toISOString()
}

function formatAmount(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Mrd`
  }
  if (amount >= 1_000_000) {
    return `${Math.round(amount / 1_000_000)} M`
  }
  return new Intl.NumberFormat('fr-FR').format(amount)
}

function evolutionStyle(evolution: number) {
  if (evolution >= 0) {
    return { backgroundColor: '#E9F9F3', color: '#00bc7d', borderColor: '#D1EEE4' }
  }
  return { backgroundColor: '#FFCDD2', color: '#D32F2F', borderColor: '#FF9E80' }
}
</script>
