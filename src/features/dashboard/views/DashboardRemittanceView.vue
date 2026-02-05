<template>
  <div class="px-4 w-full">
    <!-- Titre du tableau de bord -->
    <header class="mb-6">
      <h1 class="text-xl font-bold font-merriweathersans">Tableau de bord Remittance</h1>
      <p class="text-sm text-[#808080]">Bienvenue, {{ fullName() }}</p>
    </header>

    <!-- Filtres en haut -->
    <section class="flex flex-col md:flex-row my-5 gap-5 justify-between w-full">
      <div class="h-10 w-full">
        <DashboardTabs v-model="tabsValue" class="w-full"></DashboardTabs>
      </div>

      <div class="gap-3 w-full md:w-[60%] 2xl:w-[50%] flex justify-start lg:justify-end">
        <CommonDatesFilter :update-handler="updateData" v-model="dates"></CommonDatesFilter>
      </div>
    </section>

    <!-- Contenu principal - 2 blocs -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Flux collecté en EURO par pays -->
      <FadeSlideAnimation mode="out-in">
        <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
          <div class="animate-pulse bg-gray-200 h-[409px] rounded-xl"></div>
        </div>
        <dashboardRemittanceDoughnutCard
          :sub-title="`Transaction ${blocCommonText}`"
          v-else
          :data="collectedBloc"
          title="Flux collecté en EURO"
          currency="EUR"
        >
        </dashboardRemittanceDoughnutCard>
      </FadeSlideAnimation>

      <!-- Flux transféré en CFA par pays -->
      <FadeSlideAnimation mode="out-in">
        <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
          <div class="animate-pulse bg-gray-200 h-[409px] rounded-xl"></div>
        </div>
        <dashboardRemittanceDoughnutCard
          :sub-title="`Transaction ${blocCommonText}`"
          v-else
          :data="transferedBloc"
          title="Flux transféré en CFA"
          currency="XOF"
        >
        </dashboardRemittanceDoughnutCard>
      </FadeSlideAnimation>
    </section>
  </div>
</template>

<script setup lang="ts">
import FadeSlideAnimation from '@/shared/components/animations/fadeSlideAnimation.vue'
import CommonDatesFilter from '@/shared/components/common/commonDatesFilter.vue'
import dashboardRemittanceDoughnutCard from '@/shared/components/main/dashboard/dashboardRemittanceDoughnutCard.vue'
import DashboardTabs from '@/shared/components/main/dashboard/dashboardTabs.vue'
import { useDashBoardRemittanceFiltersQuery } from '@/shared/composables/queries/useDashboardRemittanceQueries'
import type {
  CustomRemittanceChartDataBloc,
  SumTxnsGroupByCountry,
} from '@/features/dashboard/services/dashboard-remittance-type'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { CalendarDate } from '@internationalized/date'
import moment from 'moment'
import { storeToRefs } from 'pinia'
import type { DateRange } from 'radix-vue'
import { computed, ref, watch, type Ref } from 'vue'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'

const { fullName } = useAuthStore()

const { startLoadingSkeleton } = useLoaderStore()

const { isLoading, isLoadingSkeleton } = storeToRefs(useLoaderStore())

const {
  data: dashboardData,
  filters,
  isLoading: isLoadingFilters,
} = useDashBoardRemittanceFiltersQuery()

const isLoadingData = computed(() => {
  return isLoading.value || isLoadingSkeleton.value || isLoadingFilters.value
})

const collectedBloc = computed<CustomRemittanceChartDataBloc>(() => {
  const data: CustomRemittanceChartDataBloc = {
    sum_txns: dashboardData.value?.total_stats.total_collected_euro || 0,
    sum_txns_group_by_country:
      dashboardData.value?.countries.collect.map((item) => {
        return {
          country: {
            name: item.country_name,
            flag_url: item.country_flag_url || '',
            code: item.country_code,
          },
          sum_txns: item.total_amount_euro,
        } as SumTxnsGroupByCountry
      }) || [],
    current_period_stats: {
      count_txns:
        dashboardData.value?.countries.collect.reduce((a, b) => a + b.total_count, 0) || 0,
      sum_txns:
        dashboardData.value?.countries.collect.reduce((a, b) => a + b.total_amount_euro, 0) || 0,
    },
  }
  return data
})

const transferedBloc = computed<CustomRemittanceChartDataBloc>(() => {
  const data: CustomRemittanceChartDataBloc = {
    sum_txns: dashboardData.value?.total_stats.total_transferred_cfa || 0,
    sum_txns_group_by_country:
      dashboardData.value?.countries.transfer.map((item) => {
        return {
          country: {
            name: item.country_name,
            flag_url: item.country_flag_url || '',
            code: item.country_code,
          },
          sum_txns: item.total_amount_cfa,
        } as SumTxnsGroupByCountry
      }) || [],
    current_period_stats: {
      count_txns:
        dashboardData.value?.countries.transfer.reduce((a, b) => a + b.total_count, 0) || 0,
      sum_txns:
        dashboardData.value?.countries.transfer.reduce((a, b) => a + b.total_amount_cfa, 0) || 0,
    },
  }
  return data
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
