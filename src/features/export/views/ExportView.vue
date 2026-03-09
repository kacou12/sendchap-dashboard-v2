<template>
  <div class="px-4 bg-white">
    <!-- Header -->
    <header class="mb-6 space-y-1">
      <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
        Export Financier
      </h1>
      <p class="text-neutral-30 text-sm font-normal">
        Exportez vos rapports de collecte et transfert pour vérification financière
      </p>
    </header>

    <!-- filtre de dates -->
    <section class="flex justify-between items-center my-5">
      <!-- Date -->
      <CommonDatesFilter
        :can-reset-filter="true"
        :update-handler="updateData"
        @reset-filter="resetFilter"
        v-model="dates"
      />

      <CommonDateRangePicker :default-mode="'month'" v-model="selectedMonthRange" />
    </section>

    <!-- Historique des exports -->
    <div class="cardContainer">
      <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h2 class="text-base font-semibold text-gray-800">Historique des exports</h2>
          <p class="text-sm text-neutral-30">Vos exports récents et leur statut</p>
        </div>

        <!-- Filtres tableau -->
        <section class="flex flex-wrap items-center gap-3">
          <!-- Pays -->
          <CommonSelect
            v-model="filters.country"
            title="Tous les pays"
            border-color="border-neutral-60"
            :elements="countryOptions"
          >
            <template #icon>
              <Globe class="w-4 h-4 text-neutral-40 mr-1" />
            </template>
          </CommonSelect>

          <!-- Type -->
          <CommonSelect
            v-model="filters.type"
            title="Tous"
            border-color="border-neutral-60"
            :elements="typeOptions"
          />

          <!-- Lignes par page -->
          <CommonSelect
            v-model="pageSizeStr"
            title="10 lignes"
            border-color="border-neutral-60"
            :elements="pageSizeOptions"
          />
        </section>
      </div>

      <!-- Table -->
      <CommonDataTable
        :columns="exportColumn"
        :data="data?.items ?? []"
        :total="data?.total ?? 0"
        :default-page="filters.pagination.page"
        :dynamic-width-columns="false"
        @prev-page="prevPage"
        @next-page="nextPage"
        @go-to-page="goToPage"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type Ref } from 'vue'
import type { DateRange } from 'reka-ui'
import { Globe } from 'lucide-vue-next'
import CommonDatesFilter from '@/shared/components/common/commonDatesFilter.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import { exportColumn } from '../components/tables/exportColumn'
import { useExportQuery } from '../composables/useExportQueries'
import type { DateRangeValue } from '@/shared/components/common/commonDateRangePicker.vue'
import CommonDateRangePicker from '@/shared/components/common/commonDateRangePicker.vue'

const selectedMonthRange = ref<DateRangeValue>()

const { data, filters, nextPage, prevPage, goToPage } = useExportQuery()

// ─── Dates ────────────────────────────────────────────────────────────────────

const dates = ref<DateRange>({ start: undefined, end: undefined }) as Ref<DateRange>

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
  dates.value = { start: undefined, end: undefined }
  filters.startDate = undefined
  filters.endDate = undefined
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

const countryOptions = [
  { name: 'Tous les pays', value: 'all' },
  { name: 'Sénégal', value: 'SN' },
  { name: "Côte d'Ivoire", value: 'CI' },
  { name: 'Mali', value: 'ML' },
  { name: 'Burkina Faso', value: 'BF' },
  { name: 'Niger', value: 'NE' },
  { name: 'Togo', value: 'TG' },
  { name: 'Bénin', value: 'BJ' },
  { name: 'Cameroun', value: 'CM' },
  { name: 'Gabon', value: 'GA' },
  { name: 'Congo', value: 'CG' },
  { name: 'Tchad', value: 'TD' },
  { name: 'France', value: 'FR' },
  { name: 'Belgique', value: 'BE' },
  { name: 'Canada', value: 'CA' },
]

const typeOptions = [
  { name: 'Tous', value: 'all' },
  { name: 'Collecte', value: 'Collecte' },
  { name: 'Transfert', value: 'Transfert' },
]

const pageSizeOptions = [
  { name: '10 lignes', value: '10' },
  { name: '25 lignes', value: '25' },
  { name: '50 lignes', value: '50' },
  { name: '100 lignes', value: '100' },
]
</script>
