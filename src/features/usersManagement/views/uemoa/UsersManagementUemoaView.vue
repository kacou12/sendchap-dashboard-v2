<template>
  <div class="px-4 space-y-4">
    <header class="flex flex-col md:flex-row justify-between items-center w-full">
      <section>
        <h1 class="text-xl font-bold font-merriweathersans">Tableau de Bord UEMOA</h1>
        <p class="text-sm text-[#808080]">Transferts UEMOA - Vue d'ensemble des opérations</p>
      </section>
      <section>
        <div class="w-fit md:w-[200px]">
          <CustomCountrySelect
            border-color="border-neutral-60"
            v-model="selectedCountry"
            default-width="w-full"
            title="Filtre par pays "
            :elements="uemoaCountries"
          >
          </CustomCountrySelect>
        </div>
      </section>
    </header>

    <!-- header info with dates filters -->
    <section class="my-5">
      <PeriodFilterDates @change="onPeriodChange" />
    </section>

    <!--  stats globals -->
    <section>
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <UemoaStatsCard title="Total" value="8" icon-bg-color="bg-emerald-500/10">
          <template #icon>
            <Users :size="20" class="text-emerald-600" />
          </template>
        </UemoaStatsCard>

        <UemoaStatsCard title="Actifs" value="6" icon-bg-color="bg-emerald-500/10">
          <template #icon>
            <UserCheck :size="20" class="text-emerald-600" />
          </template>
        </UemoaStatsCard>

        <UemoaStatsCard title="KYC Verifie" value="5" icon-bg-color="bg-purple-500/10">
          <template #icon>
            <CheckCircle :size="20" class="text-purple-600" />
          </template>
        </UemoaStatsCard>

        <UemoaStatsCard title="Suspendus" value="1" icon-bg-color="bg-orange-500/10">
          <template #icon>
            <UserX :size="20" class="text-orange-500" />
          </template>
        </UemoaStatsCard>
      </div>
    </section>

    <!-- Filters-->
    <section class="flex justify-between mb-4">
      <div class="flex gap-3">
        <CommonSelect
          v-model="sortModel"
          title="Trier par"
          :elements="[
            { name: 'Trier par', value: 'all' },
            { name: 'Nom croissant (A-Z)', value: 'fullname-asc' },
            { name: 'Nom décroissant (Z-A)', value: 'fullname-desc' },
            { name: 'Date croissant ', value: 'created_at-asc' },
            { name: 'Date décroissant ', value: 'created_at-desc' },
          ]"
        >
          <template #icon>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 4V13H18.25L15.25 16.75L12.25 13H14.5V4H16ZM10 14.5V16H3.25V14.5H10ZM11.5 9.25V10.75H3.25V9.25H11.5ZM11.5 4V5.5H3.25V4H11.5Z"
                fill="#666666"
              />
            </svg>
          </template>
        </CommonSelect>

        <CommonSelect
          v-model="activeModel"
          title="Filtrer par bloquage"
          :elements="[
            { name: 'Filtrer par', value: 'all' },
            { name: 'Utilisateurs bloqués', value: 'BLOCKED' },
            { name: 'Utilisateurs non bloqués', value: 'UNBLOCKED' },
          ]"
        >
          <template #icon>
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.3297 0.0416565H2.74295C2.08178 0.0416565 1.44769 0.304306 0.980168 0.771825C0.512649 1.23934 0.25 1.87344 0.25 2.53461V4.57052C0.254866 5.21758 0.511137 5.8374 0.964646 6.29897L4.08915 9.46501C4.56587 9.94707 4.83186 10.5986 4.82872 11.2766V15.6392C4.82764 16.065 4.94426 16.4828 5.16569 16.8465C5.38712 17.2102 5.70475 17.5056 6.08351 17.7001C6.46217 17.8947 6.88685 17.9821 7.31159 17.9528C7.73634 17.9235 8.145 17.7786 8.49336 17.5339L9.6235 16.7029C9.91354 16.4981 10.1502 16.2267 10.3136 15.9115C10.477 15.5962 10.5624 15.2464 10.5625 14.8913V11.4012C10.5589 11.0397 10.631 10.6814 10.7741 10.3494C10.9173 10.0174 11.1282 9.71897 11.3935 9.47332L14.9086 6.34052C15.1683 6.10818 15.3765 5.82397 15.5196 5.50622C15.6627 5.18846 15.7377 4.84423 15.7395 4.49573V2.50137C15.7313 1.86011 15.4763 1.24668 15.0275 0.788587C14.5787 0.330494 13.9706 0.0629811 13.3297 0.0416565ZM1.5214 4.57052V2.50137C1.5214 2.34134 1.55306 2.1829 1.61455 2.03516C1.67604 1.88742 1.76615 1.7533 1.87969 1.64053C1.99323 1.52776 2.12796 1.43857 2.27611 1.37809C2.42427 1.31761 2.58293 1.28704 2.74295 1.28813H6.72336L3.2083 6.77263L1.87873 5.42643C1.76521 5.31472 1.67512 5.18148 1.61377 5.0345C1.55241 4.88753 1.52101 4.72979 1.5214 4.57052ZM14.5429 4.49573C14.544 4.6675 14.509 4.83758 14.4403 4.99502C14.3716 5.15245 14.2707 5.29375 14.1441 5.40981L10.6207 8.54262C10.218 8.90206 9.89588 9.34253 9.67534 9.83516C9.4548 10.3278 9.34085 10.8615 9.34096 11.4012V14.908C9.34068 15.0624 9.30361 15.2146 9.23279 15.3519C9.16199 15.4892 9.05948 15.6076 8.93378 15.6974L7.79533 16.5284C7.63532 16.6339 7.44993 16.6946 7.25849 16.7042C7.06704 16.7137 6.87653 16.6718 6.70681 16.5827C6.5371 16.4936 6.39437 16.3606 6.29352 16.1976C6.19266 16.0346 6.13735 15.8475 6.13337 15.6558V11.2766C6.13442 10.2725 5.74041 9.3084 5.03647 8.59248L4.10576 7.68671L8.21082 1.28813H13.3297C13.489 1.28813 13.6468 1.31951 13.794 1.38048C13.9412 1.44146 14.0749 1.53082 14.1876 1.64348C14.3002 1.75614 14.3896 1.88989 14.4506 2.03708C14.5115 2.18428 14.5429 2.34204 14.5429 2.50137V4.49573Z"
                fill="#808080"
              />
            </svg>
          </template>
        </CommonSelect>
        <CommonSelect
          v-model="activeModel"
          title="Filtrer par KYC"
          :elements="[
            { name: 'Filtrer par', value: 'all' },
            { name: 'KYC validé', value: 'VERIFIED' },
            { name: 'KYC rejeté', value: 'REJECTED' },
            { name: 'KYC en attente', value: 'PENDING' },
          ]"
        >
          <template #icon>
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.3297 0.0416565H2.74295C2.08178 0.0416565 1.44769 0.304306 0.980168 0.771825C0.512649 1.23934 0.25 1.87344 0.25 2.53461V4.57052C0.254866 5.21758 0.511137 5.8374 0.964646 6.29897L4.08915 9.46501C4.56587 9.94707 4.83186 10.5986 4.82872 11.2766V15.6392C4.82764 16.065 4.94426 16.4828 5.16569 16.8465C5.38712 17.2102 5.70475 17.5056 6.08351 17.7001C6.46217 17.8947 6.88685 17.9821 7.31159 17.9528C7.73634 17.9235 8.145 17.7786 8.49336 17.5339L9.6235 16.7029C9.91354 16.4981 10.1502 16.2267 10.3136 15.9115C10.477 15.5962 10.5624 15.2464 10.5625 14.8913V11.4012C10.5589 11.0397 10.631 10.6814 10.7741 10.3494C10.9173 10.0174 11.1282 9.71897 11.3935 9.47332L14.9086 6.34052C15.1683 6.10818 15.3765 5.82397 15.5196 5.50622C15.6627 5.18846 15.7377 4.84423 15.7395 4.49573V2.50137C15.7313 1.86011 15.4763 1.24668 15.0275 0.788587C14.5787 0.330494 13.9706 0.0629811 13.3297 0.0416565ZM1.5214 4.57052V2.50137C1.5214 2.34134 1.55306 2.1829 1.61455 2.03516C1.67604 1.88742 1.76615 1.7533 1.87969 1.64053C1.99323 1.52776 2.12796 1.43857 2.27611 1.37809C2.42427 1.31761 2.58293 1.28704 2.74295 1.28813H6.72336L3.2083 6.77263L1.87873 5.42643C1.76521 5.31472 1.67512 5.18148 1.61377 5.0345C1.55241 4.88753 1.52101 4.72979 1.5214 4.57052ZM14.5429 4.49573C14.544 4.6675 14.509 4.83758 14.4403 4.99502C14.3716 5.15245 14.2707 5.29375 14.1441 5.40981L10.6207 8.54262C10.218 8.90206 9.89588 9.34253 9.67534 9.83516C9.4548 10.3278 9.34085 10.8615 9.34096 11.4012V14.908C9.34068 15.0624 9.30361 15.2146 9.23279 15.3519C9.16199 15.4892 9.05948 15.6076 8.93378 15.6974L7.79533 16.5284C7.63532 16.6339 7.44993 16.6946 7.25849 16.7042C7.06704 16.7137 6.87653 16.6718 6.70681 16.5827C6.5371 16.4936 6.39437 16.3606 6.29352 16.1976C6.19266 16.0346 6.13735 15.8475 6.13337 15.6558V11.2766C6.13442 10.2725 5.74041 9.3084 5.03647 8.59248L4.10576 7.68671L8.21082 1.28813H13.3297C13.489 1.28813 13.6468 1.31951 13.794 1.38048C13.9412 1.44146 14.0749 1.53082 14.1876 1.64348C14.3002 1.75614 14.3896 1.88989 14.4506 2.03708C14.5115 2.18428 14.5429 2.34204 14.5429 2.50137V4.49573Z"
                fill="#808080"
              />
            </svg>
          </template>
        </CommonSelect>
      </div>
      <SearchBar
        :is-loading="isFetching && filters.query !== undefined"
        v-model="filters.query"
        class="w-[50%] xl:w-[28%]"
      >
      </SearchBar>
    </section>

    <CommonDataTable
      :default-page="filters.page"
      :dynamic-width-columns="false"
      :total="usersUemoaData?.metadata.count ?? 10"
      @go-to-page="goToPageHandler"
      :columns="usersUemoaDataColumn"
      :data="usersUemoaData?.items ?? []"
      @prev-page="prevPageHandler"
      @next-page="nextPageHandler"
    >
    </CommonDataTable>
  </div>
</template>

<script setup lang="ts">
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'

import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { ref } from 'vue'
import { usersUemoaDataColumn } from '../../components/table/uemoa/userManagementUemoaDataColumn'
import { useUemoaFiltersQuery } from '../../composables/useUemoaQueries'
import { useUserUemoaFiltersStore } from '../../stores/useUserUemoaFiltersStore'
import CustomCountrySelect from '@/shared/components/common/customCountrySelect.vue'
import SearchBar from '@/shared/components/SearchBar.vue'
import PeriodFilterDates from '@/shared/components/common/commonPeriodFilterDates.vue'
import type { DateRange } from 'reka-ui'
import { CheckCircle, ShieldCheck, UserCheck, Users, UserX } from 'lucide-vue-next'

const uemoaCountries = ref([
  {
    name: 'Tous les pays',
    value: 'all',
    country_image_url:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Flag_of_the_West_African_Economic_and_Monetary_Union.svg/320px-Flag_of_the_West_African_Economic_and_Monetary_Union.svg.png',
  },
  {
    value: 'SN',
    name: 'Sénégal',
    country_image_url: 'https://flagcdn.com/w320/sn.png',
  },
  {
    value: 'CI',
    name: "Côte d'Ivoire",
    country_image_url: 'https://flagcdn.com/w320/ci.png',
  },
  {
    value: 'ML',
    name: 'Mali',
    country_image_url: 'https://flagcdn.com/w320/ml.png',
  },
  {
    value: 'BF',
    name: 'Burkina Faso',
    country_image_url: 'https://flagcdn.com/w320/bf.png',
  },
  {
    value: 'NE',
    name: 'Niger',
    country_image_url: 'https://flagcdn.com/w320/ne.png',
  },
  {
    value: 'TG',
    name: 'Togo',
    country_image_url: 'https://flagcdn.com/w320/tg.png',
  },
  {
    value: 'BJ',
    name: 'Bénin',
    country_image_url: 'https://flagcdn.com/w320/bj.png',
  },
])

const selectedCountry = ref('')

const { data: usersUemoaData, isFetching, refetch } = useUemoaFiltersQuery()
const { startLoadingSkeleton } = useLoaderStore()

const filters = useUserUemoaFiltersStore()

const [sortModel] = defineModel('sort', {
  set(value: string) {
    if (value == 'all') {
      filters.order = undefined
      filters.direction = undefined
    } else {
      const splitValue = value.split('-')
      const order = splitValue[0] as
        | 'id'
        | 'created_at'
        | 'last_login'
        | 'verification_status'
        | 'phone'
        | 'email'
        | 'firstname'
        | 'lastname'
        | 'fullname'
        | 'active'
      const direction = splitValue[1] as 'asc' | 'desc'

      filters.order = order
      filters.direction = direction
    }
    return value
  },
  default: undefined,
})

const [activeModel] = defineModel('active', {
  set(value: string) {
    if (value == 'all') {
      filters.active = undefined
    } else {
      filters.active = value == 'BLOCKED' ? false : true
    }
    return value
  },
  default: undefined,
})

const nextPageHandler = async (page: number) => {
  filters.page = filters.page + 1
  startLoadingSkeleton()
  refetch()
}

const goToPageHandler = async (page: number) => {
  filters.page = page
  startLoadingSkeleton()
  refetch()
}

const prevPageHandler = async () => {
  filters.page = filters.page - 1
  startLoadingSkeleton()
  refetch()
}

const onPeriodChange = (dates: DateRange | null) => {
  if (!dates) {
    // filters.start_date = undefined
    // filters.end_date = undefined
    return
  }

  const startDate = dates.start!.toDate('Africa/Abidjan')
  const endDate = dates.end!.toDate('Africa/Abidjan')

  startDate.setHours(0, 0, 0, 0)
  endDate.setHours(23, 59, 59, 59)

  // filters.start_date = startDate.toISOString()
  // filters.end_date = endDate.toISOString()
  // startLoadingSkeleton()
}
</script>

<style scoped></style>
