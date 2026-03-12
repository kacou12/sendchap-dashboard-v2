<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="space-y-0.5">
      <h1 class="text-xl font-bold font-merriweathersans">Rapports et Analyses</h1>
      <p class="text-sm text-muted-foreground">Performance et statistiques - Zone UEMOA</p>
    </header>

    <!-- Period filter -->
    <section>
      <PeriodFilterDates @change="onPeriodChange" />
    </section>

    <!-- Stats cards -->
    <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <ReportsUemoaStatsCard
        :icon="DollarSign"
        icon-bg="#dcfce7"
        icon-color="#16a34a"
        label="Volume total"
        :value="formatVolume(stats.total_volume)"
        :evolution="stats.volume_evolution"
      />
      <ReportsUemoaStatsCard
        :icon="ArrowLeftRight"
        icon-bg="#ede9fe"
        icon-color="#7c3aed"
        label="Transactions"
        :value="formatTx(stats.total_transactions)"
        :evolution="stats.transactions_evolution"
      />
      <ReportsUemoaStatsCard
        :icon="TrendingUp"
        icon-bg="#fff7ed"
        icon-color="#ea580c"
        label="Revenus"
        :value="formatRevenue(stats.total_revenue)"
        :evolution="stats.revenue_evolution"
      />
      <ReportsUemoaStatsCard
        :icon="Users"
        icon-bg="#fff7ed"
        icon-color="#f59e0b"
        label="Croissance moy."
        :value="`${stats.avg_growth.toFixed(1)}%`"
        subtitle="par pays"
      />
    </section>

    <!-- Charts -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <ReportsUemoaVolumeChart />
      <ReportsUemoaRevenueChart />
    </section>

    <!-- Country performance tables -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <ReportsUemoaCountryTable
        type="collect"
        title="Performance Collecte par pays"
        subtitle="Volumes de collecte (Cash In) par pays"
        :countries="collectData"
      />
      <ReportsUemoaCountryTable
        type="transfer"
        title="Performance Transfert par pays"
        subtitle="Volumes de transfert (Cash Out) par pays"
        :countries="transferData"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { DollarSign, ArrowLeftRight, TrendingUp, Users } from 'lucide-vue-next'
import type { DateRange } from 'reka-ui'
import PeriodFilterDates from '@/shared/components/common/commonPeriodFilterDates.vue'
import ReportsUemoaStatsCard from '../components/reportsUemoaStatsCard.vue'
import ReportsUemoaVolumeChart from '../components/reportsUemoaVolumeChart.vue'
import ReportsUemoaRevenueChart from '../components/reportsUemoaRevenueChart.vue'
import ReportsUemoaCountryTable from '../components/reportsUemoaCountryTable.vue'
import {
  REPORTS_UEMOA_STATS_MOCK,
  REPORTS_UEMOA_COLLECT_MOCK,
  REPORTS_UEMOA_TRANSFER_MOCK,
} from '../services/reports-uemoa-constants'
import type { ReportsUemoaStats } from '../services/reports-uemoa-type'

const stats = reactive<ReportsUemoaStats>({ ...REPORTS_UEMOA_STATS_MOCK })
const collectData = REPORTS_UEMOA_COLLECT_MOCK
const transferData = REPORTS_UEMOA_TRANSFER_MOCK

function onPeriodChange(dates: DateRange | null) {
  if (!dates?.start || !dates?.end) return
  const startDate = dates.start.toDate('Africa/Abidjan')
  const endDate = dates.end.toDate('Africa/Abidjan')
  startDate.setHours(0, 0, 0, 0)
  endDate.setHours(23, 59, 59, 59)
  // TODO: fetch data with startDate.toISOString(), endDate.toISOString()
}

function formatVolume(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(1)} Mrd`
  }
  return `${Math.round(amount / 1_000_000)} M`
}

function formatRevenue(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(1)} Mrd`
  }
  return `${Math.round(amount / 1_000_000)} M`
}

function formatTx(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`
  if (count >= 1_000) return `${Math.round(count / 1_000)}K`
  return new Intl.NumberFormat('fr-FR').format(count)
}
</script>
