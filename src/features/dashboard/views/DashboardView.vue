<template>
  <div class="px-4 overflow-hidden">
    <!-- Titre du tableau de bord -->
    <header class="mb-6 flex items-center gap-2">
      <button class="hidden xl:block p-2 -ml-2 mr-2" @click="toggleSidebarExpanded">
        <svg
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-6 w-6 transform"
          :class="isSidebarExpanded ? 'rotate-180' : 'rotate-0'"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <line x1="4" y1="6" x2="14" y2="6" />
          <line x1="4" y1="18" x2="14" y2="18" />
          <path d="M4 12h17l-3 -3m0 6l3 -3" />
        </svg>
      </button>
      <h1 class="text-xl font-bold font-merriweathersans">Tableau de bord</h1>
      <p class="text-sm text-[#808080]">Bienvenue, {{ fullName() }}</p>
    </header>

    <!-- Filtres en haut -->
    <section class="flex flex-col md:flex-row my-5 gap-5 justify-between w-full">
      <div class="h-10">
        <DashboardTabs v-model="tabsValue" class="w-full"></DashboardTabs>
      </div>

      <div class="gap-3 w-full md:w-[60%] 2xl:w-[50%] flex justify-start lg:justify-end">
        <CommonDatesFilter :update-handler="updateData" v-model="dates"></CommonDatesFilter>
      </div>
    </section>

    <!-- Contenu principal -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Cards principales -->

      <FadeSlideAnimation mode="out-in">
        <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
          <div class="animate-pulse bg-gray-200 h-[409px] rounded-xl"></div>
        </div>
        <dashboardDoughnutCard
          :sub-title="`Transaction ${blocCommonText}`"
          v-else
          :data="collectedBloc"
          title="Montant total collecté"
        >
        </dashboardDoughnutCard>
      </FadeSlideAnimation>

      <FadeSlideAnimation mode="out-in">
        <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
          <div class="animate-pulse bg-gray-200 h-[409px] rounded-xl"></div>
        </div>
        <dashboardDoughnutCard
          :sub-title="`Transaction ${blocCommonText}`"
          v-else
          :data="transferedBloc"
          title="Montant total transferé"
        >
        </dashboardDoughnutCard>
      </FadeSlideAnimation>

      <FadeSlideAnimation mode="out-in">
        <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
          <div class="animate-pulse bg-gray-200 h-[192px] rounded-xl"></div>
        </div>

        <DashboardDoughnutWithoutNetworkCard
          v-else
          :is-loading-filters="isLoadingFilters"
          :sub-title="`Montant total de cartes cadeaux  ${blocCommonText}`"
          :data="giftCardAmountBloc"
          title="Montant total de cartes cadeaux"
          :show-network-details="false"
        >
        </DashboardDoughnutWithoutNetworkCard>
      </FadeSlideAnimation>

      <FadeSlideAnimation mode="out-in">
        <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
          <div class="animate-pulse bg-gray-200 h-[192px] rounded-xl"></div>
        </div>

        <DashboardDoughnutWithoutNetworkCard
          v-else
          :is-loading-filters="isLoadingFilters"
          :data="giftCardCountBloc"
          :is-money="false"
          title="Nombre total de cartes cadeaux"
          :sub-title="`Nombre  de cartes cadeaux  ${blocCommonText}`"
          :show-network-details="false"
        >
        </DashboardDoughnutWithoutNetworkCard>
      </FadeSlideAnimation>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
      <!-- <DashboardUserCard
        title="Nombre total de transferts d'argent"
        :preview_count="dashboardData?.previous_period_stats.count_transferts_txns"
        :count="dashboardData?.current_period_stats.count_transferts_txns"
      ></DashboardUserCard> -->

      <!-- <div>
        <CommonBarStatut
          title="Nombre total de transactions"
          :items="transactionRepartitionData"
        ></CommonBarStatut>
      </div> -->
    </section>

    <!-- Trafic des utilisateurs par reseau -->
    <section class="">
      <UserTrafficByNetworkCard :data="dashboardData!.monthly_chart" v-if="isFetched" class="my-8">
      </UserTrafficByNetworkCard>
    </section>

    <!-- Status de transactions -->
    <section class="flex flex-col lg:flex-row h-[455px] gap-4 my-5">
      <div class="lg:w-[40%]">
        <FadeSlideAnimation class="h-full" mode="out-in">
          <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
            <div class="animate-pulse bg-gray-200 h-[455px] rounded-xl"></div>
          </div>
          <DashboardRecentTransactions v-else :transactions="dashboardData!.recent_transactions">
          </DashboardRecentTransactions>
        </FadeSlideAnimation>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import UserTrafficByNetworkCard from '@/shared/components/aggregatorSwitch/userTrafficByNetworkCard.vue'
import FadeSlideAnimation from '@/shared/components/animations/fadeSlideAnimation.vue'
import CommonDatesFilter from '@/shared/components/common/commonDatesFilter.vue'
import dashboardDoughnutCard from '@/features/dashboard/components/dashboardDoughnutCard.vue'
import DashboardDoughnutWithoutNetworkCard from '@/features/dashboard/components/dashboardDoughnutWithoutNetworkCard.vue'
import DashboardRecentTransactions from '@/features/dashboard/components/dashboardRecentTransactions.vue'
import DashboardTabs from '@/features/dashboard/components/dashboardTabs.vue'
import { useDashBoardFiltersQuery } from '@/features/dashboard/composables/useDashboardQueries'

import type {
  CustomChartDataBloc,
  CustomGiftCardDataBloc,
  SumTxnsGroupByProvider,
} from '@/features/dashboard/services/dashboard-alpha-type'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { CalendarDate } from '@internationalized/date'
import moment from 'moment'
import { storeToRefs } from 'pinia'
import type { DateRange } from 'radix-vue'
import { computed, inject, ref, watch, type Ref } from 'vue'
import { generateColor } from '@/shared/helpers/common.helpers'
import TestDialog from '@/shared/components/TestDialog.vue'
import type { InjectionKey } from 'vue'
import { sidebarStateKey } from '@/shared/layouts/provide-state-key'

const { isSidebarExpanded, toggleSidebarExpanded } = inject(sidebarStateKey)!

const { user, fullName } = useAuthStore()

const { startLoadingSkeleton } = useLoaderStore()

const { isLoading, isLoadingSkeleton } = storeToRefs(useLoaderStore())

const {
  isFetched,
  data: dashboardData,
  filters,
  isLoading: isLoadingFilters,
} = useDashBoardFiltersQuery()

const isLoadingData = computed(() => {
  return isLoading.value || isLoadingSkeleton.value || isLoadingFilters.value
})

const collectedBloc = computed<CustomChartDataBloc>(() => {
  const data: CustomChartDataBloc = {
    sum_txns: dashboardData.value?.total_stats.total_collected || 0,
    sum_txns_group_by_provider:
      dashboardData.value?.providers.collect.map((item) => {
        return {
          provider: {
            name: item.provider_name,
            image_url: item.provider_image_url,
          },
          sum_txns: item.total_amount,
        } as SumTxnsGroupByProvider
      }) || [],
    current_period_stats: {
      count_txns:
        dashboardData.value?.providers.collect.reduce((a, b) => a + b.total_count, 0) || 0,
      sum_txns: dashboardData.value?.providers.collect.reduce((a, b) => a + b.total_amount, 0) || 0,
    },
    // previous_period_stats: {
    //   count_txns: dashboardData.value?.previous_period_stats.count_collected_txns || 0,
    //   sum_txns: dashboardData.value?.previous_period_stats.sum_collected_txns || 0,
    // },
  }
  return data
})

const transferedBloc = computed<CustomChartDataBloc>(() => {
  const data: CustomChartDataBloc = {
    sum_txns: dashboardData.value?.total_stats.total_transferred || 0,
    sum_txns_group_by_provider:
      dashboardData.value?.providers.transfer.map((item) => {
        return {
          provider: {
            name: item.provider_name,
            image_url: item.provider_image_url,
          },
          sum_txns: item.total_amount,
        } as SumTxnsGroupByProvider
      }) || [],
    current_period_stats: {
      count_txns:
        dashboardData.value?.providers.transfer.reduce((a, b) => a + b.total_count, 0) || 0,
      sum_txns:
        dashboardData.value?.providers.transfer.reduce((a, b) => a + b.total_amount, 0) || 0,
    },
    // previous_period_stats: {
    //   count_txns: dashboardData.value?.previous_period_stats.count_transferts_txns || 0,
    //   sum_txns: dashboardData.value?.previous_period_stats.sum_transfered_txns || 0,
    // },
  }
  return data
})

const giftCardAmountBloc = computed<CustomGiftCardDataBloc>(() => {
  const data: CustomGiftCardDataBloc = {
    total: dashboardData.value?.total_stats.total_giftcards_amount || 0,
    // total_gift_card_broup_by_brand:
    //   dashboardData.value?.total_amount_gift_cards_group_by_brand.map((item) => {
    //     return { brand: item.brand, sum_or_total: item.total_amount }
    //   }) || [],
    current_period_stats: {
      total: dashboardData.value?.total_stats.total_giftcards_amount || 0,
    },
    // previous_period_stats: {
    //   total: dashboardData.value?.previous_period_stats.sum_giftcard_txns || 0,
    // },
  }
  return data
})

const defaultGiftCardColor = [
  {
    name: 'apple',
    color: '#000000',
  },
  {
    name: 'xbox',
    color: '#22C55E',
  },
  {
    name: 'playstation',
    color: '#3B82F6',
  },
  {
    name: 'netflix',
    color: '#EF4444',
  },
]

const getColorTootip = (name: string) => {
  const finded = defaultGiftCardColor.find((d) => d.name == name)
  return finded == undefined ? generateColor() : finded.color
}

// const giftCardDataColor = computed(() => {
//   const dataColor: { name: string; color: string }[] = []
//   dashboardData.value?.total_amount_gift_cards_group_by_brand.forEach((d, index) => {
//     dataColor.push({
//       name: d.brand,
//       color: getColorTootip(d.brand),
//     })
//   })
//   return dataColor
// })
const giftCardCountBloc = computed<CustomGiftCardDataBloc>(() => {
  const data: CustomGiftCardDataBloc = {
    total: dashboardData.value?.total_stats.total_giftcards_count || 0,
    // total_gift_card_broup_by_brand:
    //   dashboardData.value?.count_gift_cards_group_by_brand.map((item) => {
    //     return { brand: item.brand, sum_or_total: item.count }
    //   }) || [],
    current_period_stats: {
      total: dashboardData.value?.total_stats.total_giftcards_count || 0,
    },
    // previous_period_stats: {
    //   total: dashboardData.value?.previous_period_stats.count_giftcard_txns || 0,
    // },
  }
  return data
})

const tabsValue = ref('0')
let date = new Date()
// let momentDate = moment();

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
  console.log('wataru')
  const startDate = dates.value.start!.toDate('Africa/Abidjan')
  const endDate = dates.value.end!.toDate('Africa/Abidjan')
  filters.dates = [
    dates.value.start!.toDate('Africa/Abidjan'),
    dates.value.end!.toDate('Africa/Abidjan'),
  ]
  startLoadingSkeleton()
}

watch(tabsValue, (n, o) => {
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

// const transactionRepartitionData = computed<LocalPurChasingCardType[]>(() => {
//   if (!dashboardData.value) return []
//   return [
//     {
//       id: 1,
//       subscriptionType: 'Refusé',
//       subscriptionCount:
//         dashboardData.value!.count_txns_group_by_status.find(
//           (item: Status) => item.status == TransactionStatusEnum.FAILED.value,
//         )?.count_txns ?? 0,
//       color: '#000000',
//     },
//     {
//       id: 2,
//       subscriptionType: 'En cours ',
//       subscriptionCount:
//         dashboardData.value!.count_txns_group_by_status.find(
//           (item: Status) => item.status == TransactionStatusEnum.PROCESSING.value,
//         )?.count_txns ?? 0,
//       color: '#3b82f6',
//     },
//     {
//       id: 3,
//       subscriptionType: 'En attente',
//       subscriptionCount:
//         dashboardData.value!.count_txns_group_by_status.find(
//           (item: Status) => item.status == TransactionStatusEnum.PENDING.value,
//         )?.count_txns ?? 0,
//       color: '#eab308',
//     },
//     {
//       id: 3,
//       subscriptionType: 'Réussi',
//       subscriptionCount:
//         dashboardData.value!.count_txns_group_by_status.find(
//           (item: Status) => item.status == TransactionStatusEnum.SUCCESS.value,
//         )?.count_txns ?? 0,
//       color: '#22C55E',
//     },
//   ]
// })
</script>

<style>
/* Ajoutez des styles personnalisés si nécessaire */
</style>
