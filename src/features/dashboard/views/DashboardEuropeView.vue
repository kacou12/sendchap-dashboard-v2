<template>
  <div class="px-4 w-full space-y-4">
    <!-- header info with dates filters -->
    <header class="flex flex-col md:flex-row justify-between items-center w-full">
      <section>
        <h1 class="text-xl font-bold font-merriweathersans">Tableau de Bord Europe</h1>
        <p class="text-sm text-[#808080]">
          Transferts Europe vers Afrique - Vue d'ensemble des operations
        </p>
      </section>
      <section class="flex flex-col md:flex-row my-5 gap-5 justify-between w-fit">
        <div class="h-10 w-full">
          <DashboardTabs v-model="tabsValue" class="w-full"></DashboardTabs>
        </div>

        <div class="gap-3 w-full md:w-[60%] 2xl:w-[50%] flex justify-start lg:justify-end">
          <CommonDatesFilter :update-handler="updateData" v-model="dates"></CommonDatesFilter>
        </div>
      </section>
    </header>

    <!-- global stats cards grid -->
    <section>
      <!-- Grid de cards comme dans l'image -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <!-- Volume Total -->
        <EuropeStatsCard
          icon="€"
          icon-bg-color="bg-indigo-90"
          icon-color="text-indigo-50"
          value="€12.4M"
          title="Volume Total"
          description="vs mois précédent"
          :variation="12.5"
        />

        <!-- Transactions -->
        <EuropeStatsCard
          icon="💸"
          icon-bg-color="bg-teal-90"
          icon-color="text-teal-50"
          value="45,234"
          title="Transactions"
          description="ce mois"
          :variation="8.2"
        />

        <!-- Utilisateurs Actifs -->
        <EuropeStatsCard
          icon="👥"
          icon-bg-color="bg-primary-90"
          icon-color="text-primary-40"
          value="8,247"
          title="Utilisateurs Actifs"
          description="30 derniers jours"
          :variation="23.1"
        />

        <!-- Corridors Actifs -->
        <EuropeStatsCard
          icon="🌍"
          icon-bg-color="bg-amber-90"
          icon-color="text-amber-50"
          value="12"
          title="Corridors Actifs"
          description="Europe → Afrique"
          variation="+2"
        />
      </div>
    </section>

    <!-- Flux Collectes en Europe et Flux Reverses en Afrique -->
    <section class="flex flex-col md:flex-row items-stretch gap-6">
      <!--  Flux Collectes en Europe -->
      <article class="md:flex-1 flex">
        <EuropeFlowCard class="w-full" />
      </article>
      <!-- Flux Reverses en Afrique -->
      <article class="md:flex-1 flex">
        <EuropeReverseFlowsInAfricaCard class="w-full" />
      </article>
    </section>

    <!-- Volume Euros Collectes  et Top Corridors Europe → Afrique -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!--  Volume Euros Collectes -->
      <!-- <article>
        <VolumeEurosCard />
      </article> -->
      <article>
        <TopcorridorsEuropeToAfricacard />
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import EuropeFlowCard from '@/shared/components/common/v2/europe/stats/europeFlowCard.vue'
import EuropeStatsCard from '@/shared/components/common/v2/europe/stats/europeStatsCard.vue'
import EuropeReverseFlowsInAfricaCard from '@/shared/components/common/v2/europe/stats/reverseFlow/europeReverseFlowsInAfricaCard.vue'
import VolumeEurosCard from '@/shared/components/common/v2/europe/stats/volumeEuros/volumeEurosCard.vue'
import { useDashboardEuropeFiltersQuery } from '@/shared/composables/queries/useDashboardEuropeQueries'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { CalendarDate } from '@internationalized/date'
import moment from 'moment'
import { storeToRefs } from 'pinia'
import type { DateRange } from 'radix-vue'
import { computed, ref, watch, type Ref } from 'vue'

import CommonDatesFilter from '@/shared/components/common/commonDatesFilter.vue'
import TopcorridorsEuropeToAfricacard from '@/shared/components/common/v2/europe/stats/topCorridorsEuropeToAfrica/topCorridorsEuropeToAfricaCard.vue'
import DashboardTabs from '@/shared/components/main/dashboard/dashboardTabs.vue'

const { fullName } = useAuthStore()

const { startLoadingSkeleton } = useLoaderStore()

const { isLoading, isLoadingSkeleton } = storeToRefs(useLoaderStore())

const {
  data: dashboardData,
  filters,
  isLoading: isLoadingFilters,
} = useDashboardEuropeFiltersQuery()

const isLoadingData = computed(() => {
  return isLoading.value || isLoadingSkeleton.value || isLoadingFilters.value
})

const tabsValue = ref('0')
let date = new Date()

const blocCommonText = computed(() => {
  if (tabsValue.value == '0') {
    return " d'aujourd'hui"
  }
  if (tabsValue.value == '1') {
    return " d'hier"
  }
  if (tabsValue.value == '7') {
    return ' sur les 7 derniers jours'
  }
  if (tabsValue.value == '30') {
    return ' sur les 30 derniers jours'
  }

  return ` entre ${moment(dates.value.start!.toDate('Africa/Abidjan')).format('DD/MM/YYYY')} et ${moment(dates.value.end!.toDate('Africa/Abidjan')).format('DD/MM/YYYY')} `
})

const dates = ref({
  start: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()),
  end: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()),
}) as Ref<DateRange>

const updateData = () => {
  tabsValue.value = ''
  filters.dates = [
    dates.value.start!.toDate('Africa/Abidjan'),
    dates.value.end!.toDate('Africa/Abidjan'),
  ]
  startLoadingSkeleton()
}

watch(tabsValue, (n) => {
  if (n == '') {
    filters.period = 'custom'
    return
  } else if (n == '0') {
    filters.period = 'today'
  } else if (n == '1') {
    filters.period = 'yesterday'
  } else if (n == '7') {
    filters.period = 'week'
  } else if (n == '30') {
    filters.period = 'month'
  }

  // yesterday
  if (n == '1') {
    dates.value = {
      start: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()).subtract({
        days: parseInt('1'),
      }),
      end: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()).subtract({
        days: parseInt('1'),
      }),
    }
  } else {
    dates.value = {
      start: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()).subtract({
        days: parseInt(n),
      }),
      end: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()),
    }
  }

  filters.dates = [
    dates.value.start!.toDate('Africa/Abidjan'),
    dates.value.end!.toDate('Africa/Abidjan'),
  ]
  startLoadingSkeleton()
})
</script>

<style>
/* Ajoutez des styles personnalisés si nécessaire */
</style>
