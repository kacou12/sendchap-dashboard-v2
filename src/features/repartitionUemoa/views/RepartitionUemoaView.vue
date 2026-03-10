<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="space-y-0.5">
      <h1 class="text-xl font-bold font-merriweathersans">Repartition</h1>
      <p class="text-sm text-muted-foreground">
        Repartition des volumes par pays et operateur - Zone UEMOA
      </p>
    </header>

    <!-- Filters -->
    <section class="">
      <PeriodFilterDates :can-reset-filter="false" @change="onPeriodChange" />
    </section>

    <section>
      <div class="flex items-center gap-2">
        <!-- <Globe class="w-4 h-4 text-muted-foreground shrink-0" /> -->
        <CommonSelect
          v-model="selectedCountry"
          title="Tous les pays"
          :elements="REPARTITION_UEMOA_COUNTRY_OPTIONS"
          default-width="w-fit"
          border-color="border-neutral-60"
        />
      </div>
    </section>

    <!-- Stats cards -->
    <section class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <UemoaStatsCard
        title="Total Collecte"
        :value="`${formatAmount(stats.total_collect)} XOF`"
        icon-bg-color="bg-purple-500/10"
      >
        <template #icon>
          <ArrowDownLeft class="w-5 h-5 text-purple-600" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard
        title="Total Transfert"
        :value="`${formatAmount(stats.total_transfer)} XOF`"
        icon-bg-color="bg-purple-500/10"
      >
        <template #icon>
          <ArrowUpRight class="w-5 h-5 text-purple-600" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard
        title="Transactions"
        :value="stats.total_transactions.toLocaleString('fr-FR')"
        icon-bg-color="bg-emerald-500/10"
      >
        <template #icon>
          <Activity class="w-5 h-5 text-emerald-600" />
        </template>
      </UemoaStatsCard>
    </section>

    <!-- Volume par Reseau -->
    <RepartitionUemoaVolumeReseau :volume-data="volumeData" />

    <!-- Repartition par Pays -->
    <section class="space-y-3 cardContainer">
      <div>
        <div class="flex items-center gap-2">
          <Globe class="w-4 h-4 text-muted-foreground" />
          <h2 class="text-sm font-semibold text-foreground">Repartition par Pays</h2>
        </div>
        <p class="text-xs text-muted-foreground mt-0.5 ml-6">
          Volumes de collecte et transfert par pays et operateur Mobile Money
        </p>
      </div>

      <RepartitionUemoaCountryTable
        :countries="filteredCountries"
        :operator-summaries="REPARTITION_UEMOA_OPERATORS_MOCK"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowDownLeft, ArrowUpRight, Activity, Globe } from 'lucide-vue-next'
import type { DateRange } from 'reka-ui'
import PeriodFilterDates from '@/shared/components/common/commonPeriodFilterDates.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import RepartitionUemoaVolumeReseau from '../components/repartitionUemoaVolumeReseau.vue'
import RepartitionUemoaCountryTable from '../components/repartitionUemoaCountryTable.vue'
import {
  REPARTITION_UEMOA_STATS_MOCK,
  REPARTITION_UEMOA_VOLUME_MOCK,
  REPARTITION_UEMOA_COUNTRIES_MOCK,
  REPARTITION_UEMOA_OPERATORS_MOCK,
  REPARTITION_UEMOA_COUNTRY_OPTIONS,
} from '../services/repartition-uemoa-constants'

const stats = REPARTITION_UEMOA_STATS_MOCK
const volumeData = REPARTITION_UEMOA_VOLUME_MOCK

const selectedCountry = ref<string>('all')

const filteredCountries = computed(() => {
  if (!selectedCountry.value || selectedCountry.value === 'all') {
    return REPARTITION_UEMOA_COUNTRIES_MOCK
  }
  return REPARTITION_UEMOA_COUNTRIES_MOCK.filter((c) => c.country_code === selectedCountry.value)
})

function onPeriodChange(_dates: DateRange | null) {
  // TODO: fetch data with dates
}

function formatAmount(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Mrd`
  }
  if (amount >= 1_000_000) {
    return `${Math.round(amount / 1_000_000)} M`
  }
  return new Intl.NumberFormat('fr-FR').format(amount)
}
</script>
