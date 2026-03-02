<template>
  <div class="px-4 bg-white">
    <!-- Header -->
    <header class="mb-6 space-y-1">
      <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
        Transactions UEMOA
      </h1>
      <p class="text-neutral-30 text-sm font-normal">Gestion des transactions UEMOA</p>
    </header>

    <!-- Tabs filtre statut -->
    <section>
      <CommonTabs
        mode="full-color"
        :full-width="false"
        align="left"
        v-model:activeTab="activeTab"
        :tabs="tabs"
      >
        <template #recentes>
          <!-- Contenu : transactions récentes -->
        </template>

        <template #a_rembourser>
          <!-- Contenu : transactions à rembourser -->
        </template>

        <template #en_attente>
          <!-- Contenu : transactions en attente -->
        </template>

        <template #en_cours>
          <!-- Contenu : transactions en cours -->
        </template>
      </CommonTabs>
    </section>

    <div class="h-px bg-neutral-70 my-5"></div>

    <article class="cardContainer">
      <!-- Filtres -->
      <section class="flex flex-wrap items-center gap-3 mb-4">
        <!-- Date -->
        <CommonDatesFilter
          :can-reset-filter="true"
          :update-handler="updateData"
          @reset-filter="resetFilter"
          v-model="dates"
        />

        <!-- Type -->
        <CommonSelect
          v-model="filters.type"
          title="Tous les types"
          border-color="border-neutral-60"
          :elements="typeOptions"
        >
          <template #icon>
            <Filter class="w-4 h-4 text-neutral-40 mr-1" />
          </template>
        </CommonSelect>

        <!-- Réseau payeur -->
        <CommonSelect
          v-model="filters.payerProvider"
          title="Tous les réseaux"
          border-color="border-neutral-60"
          :elements="networkOptions"
        >
          <template #icon>
            <Smartphone class="w-4 h-4 text-neutral-40 mr-1" />
          </template>
        </CommonSelect>

        <!-- Réseau bénéficiaire -->
        <CommonSelect
          v-model="filters.beneficiaryProvider"
          title="Tous les réseaux"
          border-color="border-neutral-60"
          :elements="networkOptions"
        >
          <template #icon>
            <Smartphone class="w-4 h-4 text-neutral-40 mr-1" />
          </template>
        </CommonSelect>

        <!-- Pays payeur -->
        <CommonSelect
          v-model="filters.payerCountry"
          title="Tous les pays"
          border-color="border-neutral-60"
          :elements="countryOptions"
        >
          <template #icon>
            <MapPin class="w-4 h-4 text-neutral-40 mr-1" />
          </template>
        </CommonSelect>

        <!-- Zone destination -->
        <CommonSelect
          v-model="filters.destinationZone"
          title="Toutes destinations"
          border-color="border-neutral-60"
          :elements="destinationOptions"
        >
          <template #icon>
            <MapPin class="w-4 h-4 text-neutral-40 mr-1" />
          </template>
        </CommonSelect>

        <!-- Lignes par page -->
        <CommonSelect
          v-model="pageSizeStr"
          title="10 lignes"
          border-color="border-neutral-60"
          :elements="pageSizeOptions"
        />
      </section>

      <!-- Search -->
      <section class="mb-4">
        <SearchBar class="w-full xl:w-[30%]"></SearchBar>
      </section>
    </article>

    <!-- Table -->
    <section class="mt-4">
      <CommonDataTable
        :columns="transactionUemoaColumn"
        :data="data?.items ?? []"
        :total="data?.metadata.count ?? 0"
        :default-page="filters.pagination.page"
        :dynamic-width-columns="false"
        @prev-page="prevPage"
        @next-page="nextPage"
        @go-to-page="goToPage"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, type Ref } from 'vue'
import { CalendarDate } from '@internationalized/date'
import type { DateRange } from 'reka-ui'
import { Filter, MapPin, Smartphone } from 'lucide-vue-next'
import type { Tab } from '@/core/interfaces/global.interface'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonDatesFilter from '@/shared/components/common/commonDatesFilter.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import SearchBar from '@/shared/components/SearchBar.vue'
import { transactionUemoaColumn } from '../../components/tables/transactionUemoaColumn'
import { useTransactionUemoaQuery } from '../../composables/useTransactionUemoaQueries'

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const tabs: Tab[] = [
  { id: 'recentes', label: 'Recentes' },
  { id: 'a_rembourser', label: 'A rembourser' },
  { id: 'en_attente', label: 'En attente' },
  { id: 'en_cours', label: 'En cours' },
]

const activeTab = ref<string | null>('recentes')

const { data, filters, nextPage, prevPage, goToPage } = useTransactionUemoaQuery()

// ─── Dates ────────────────────────────────────────────────────────────────────

const today = new Date()
const dates = ref({
  start: undefined,
  end: undefined,
}) as Ref<DateRange>

const updateData = () => {
  if (dates.value.start && dates.value.end) {
    const startDate = dates.value.start.toDate('Africa/Abidjan')
    const endDate = dates.value.end.toDate('Africa/Abidjan')
    startDate.setHours(0, 0, 0, 0)
    endDate.setHours(23, 59, 59, 999)
    filters.startDate = startDate
    filters.endDate = endDate
  }
}

const resetFilter = () => {
  console.log('reset')
  dates.value = {
    start: undefined,
    end: undefined,
  }
  // filters.dates = []
  // filters.start_date = undefined
  // filters.end_date = undefined
}

// ─── Page size ────────────────────────────────────────────────────────────────

const pageSizeStr = computed({
  get: () => String(filters.pagination.limit),
  set: (v) => {
    filters.pagination.limit = Number(v)
    filters.pagination.page = 1
  },
})

// ─── Filter options ───────────────────────────────────────────────────────────

const typeOptions = [
  { name: 'Tous les types', value: 'all' },
  { name: "Transfert d'argent", value: 'trensfert_argent' },
]

const networkOptions = [
  { name: 'Tous les réseaux', value: 'all' },
  { name: 'Orange Money', value: 'Orange Money' },
  { name: 'Wave', value: 'Wave' },
  { name: 'MTN MoMo', value: 'MTN MoMo' },
  { name: 'Airtel Money', value: 'Airtel Money' },
  { name: 'Interac', value: 'Interac' },
]

const countryOptions = [
  { name: 'Tous les pays', value: 'all' },
  { name: 'Sénégal', value: 'SN' },
  { name: "Côte d'Ivoire", value: 'CI' },
  { name: 'Mali', value: 'ML' },
  { name: 'Burkina Faso', value: 'BF' },
  { name: 'Niger', value: 'NE' },
  { name: 'Togo', value: 'TG' },
  { name: 'Bénin', value: 'BJ' },
]

const destinationOptions = [
  { name: 'Toutes destinations', value: 'all' },
  { name: 'Zone UEMOA uniquement', value: 'uemoa' },
  { name: 'Zone CEMAC', value: 'cemac' },
  { name: 'Amérique du Nord', value: 'canada' },
  { name: 'Europe', value: 'europe' },
  { name: 'Maghreb', value: 'maghreb' },
]

const pageSizeOptions = [
  { name: '10 lignes', value: '10' },
  { name: '25 lignes', value: '25' },
  { name: '50 lignes', value: '50' },
  { name: '100 lignes', value: '100' },
]

// ─── Sync onglet actif → filtres ──────────────────────────────────────────────

watch(activeTab, (tab) => {
  filters.status = undefined
  filters.state = undefined

  if (tab === 'a_rembourser') filters.state = 'Refund'
  else if (tab === 'en_attente') filters.status = 'Pending'
  else if (tab === 'en_cours') filters.status = 'Processing'
})
</script>
