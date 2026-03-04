<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h1 class="text-xl font-bold font-merriweathersans">Liste des pays UEMOA</h1>
        <p class="text-sm text-muted-foreground">Gestion des pays et opérateurs de la zone UEMOA</p>
      </div>
      <countryUemoaFormModal mode="create">
        <Button class="gap-2 mt-3 md:mt-0">
          <Plus class="w-4 h-4" />
          Ajouter un pays
        </Button>
      </countryUemoaFormModal>
    </header>

    <!-- Stats -->
    <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <UemoaStatsCard title="Total pays" :value="stats.total" icon-bg-color="bg-primary/10">
        <template #icon>
          <Globe :size="20" class="text-primary" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard title="Pays actifs" :value="stats.actifs" icon-bg-color="bg-emerald-500/10">
        <template #icon>
          <CheckCircle :size="20" class="text-emerald-600" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard
        title="Total opérateurs"
        :value="stats.operateurs"
        icon-bg-color="bg-blue-500/10"
      >
        <template #icon>
          <Smartphone :size="20" class="text-blue-600" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard
        title="Remittance active"
        :value="stats.remittance"
        icon-bg-color="bg-purple-500/10"
      >
        <template #icon>
          <ArrowLeftRight :size="20" class="text-purple-600" />
        </template>
      </UemoaStatsCard>
    </section>

    <!-- Filters -->
    <section class="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      <SearchBar
        v-model="filters.q"
        :is-loading="isFetching && !!filters.q"
        class="w-full sm:w-[260px]"
      />

      <!-- Filtre opérateur -->
      <commonSelect
        v-model="operatorFilter"
        title="Tous les opérateurs"
        :elements="operatorFilterOptions"
        defaultWidth="w-fit"
        borderColor="border-neutral-60"
      >
        <template #icon>
          <Smartphone class="w-4 h-4 text-muted-foreground" />
        </template>
      </commonSelect>

      <!-- Filtre statut -->
      <commonSelect
        v-model="statusFilter"
        title="Tous les statuts"
        :elements="statusFilterOptions"
        defaultWidth="w-fit"
        borderColor="border-neutral-60"
      />

      <!-- Filtre chiffres -->
      <commonSelect
        v-model="digitsFilter"
        title="Tous les formats"
        :elements="digitsFilterOptions"
        defaultWidth="w-fit"
        borderColor="border-neutral-60"
      />
    </section>

    <!-- Table -->
    <CommonDataTable
      :default-page="filters.page"
      :dynamic-width-columns="false"
      :total="data?.total ?? 0"
      :columns="countryUemoaColumn"
      :data="filteredData"
      @prev-page="prevPage"
      @next-page="nextPage"
      @go-to-page="goToPage"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Globe, CheckCircle, Smartphone, ArrowLeftRight, Plus } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import SearchBar from '@/shared/components/SearchBar.vue'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import { useCountriesUemoaQuery } from '../../composables/useCountriesUemoaQueries'
import { countryUemoaColumn } from '../../components/uemoa/table/countryUemoaColumn'
import countryUemoaFormModal from '../../components/uemoa/modals/countryUemoaAddFormModal.vue'
import { UEMOA_OPERATORS_CATALOG } from '../../mocks/countries-uemoa.mock'

const { data, isFetching, filters, nextPage, prevPage, goToPage } = useCountriesUemoaQuery()

// ─── Filtres locaux ───────────────────────────────────────────────────────────
const operatorFilter = ref<string>('all')
const statusFilter = ref<string>('all')
const digitsFilter = ref<string>('all')

const operatorFilterOptions = [
  { name: 'Tous les opérateurs', value: 'all' },
  ...UEMOA_OPERATORS_CATALOG.map((op) => ({ name: op.name, value: op.id })),
]

const statusFilterOptions = [
  { name: 'Tous les statuts', value: 'all' },
  { name: 'Actif', value: 'active' },
  { name: 'Inactif', value: 'inactive' },
]

const digitsFilterOptions = [
  { name: 'Tous les formats', value: 'all' },
  { name: '7 chiffres', value: '7' },
  { name: '8 chiffres', value: '8' },
  { name: '9 chiffres', value: '9' },
  { name: '10 chiffres', value: '10' },
]

// ─── Données filtrées (côté client) ──────────────────────────────────────────
const filteredData = computed(() => {
  let items = data.value?.items ?? []

  if (operatorFilter.value !== 'all') {
    items = items.filter((c) => c.operators.some((op) => op.id === operatorFilter.value))
  }
  if (statusFilter.value !== 'all') {
    items = items.filter((c) => (statusFilter.value === 'active' ? c.active : !c.active))
  }
  if (digitsFilter.value !== 'all') {
    items = items.filter((c) => c.phonenumber_length === Number(digitsFilter.value))
  }

  return items
})

// ─── Stats ────────────────────────────────────────────────────────────────────
const stats = computed(() => {
  const items = data.value?.items ?? []
  return {
    total: items.length,
    actifs: items.filter((c) => c.active).length,
    operateurs: [...new Set(items.flatMap((c) => c.operators.map((o) => o.id)))]?.length,
    remittance: items.filter((c) => c.remittance_enabled).length,
  }
})
</script>
