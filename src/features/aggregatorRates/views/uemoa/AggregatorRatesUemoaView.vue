<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h1 class="text-xl font-bold font-merriweathersans">Taux des Agregateurs</h1>
        <p class="text-sm text-muted-foreground">
          Parametrage des frais avec les partenaires techniques et operateurs directs
        </p>
      </div>
      <div class="flex items-center gap-2 mt-3 md:mt-0">
        <!-- Search -->
        <SearchBar v-model="search" class="min-w-[220px]" />
        <!-- Country filter (direct operators tab only) -->
        <CommonSelect
          v-if="activeTab === 'operateurs-directs'"
          v-model="countryFilter"
          title="Tous les pays"
          :elements="countryFilterOptions"
          defaultWidth="w-fit"
          borderColor="border-neutral-60"
        />
        <!-- Add partner (aggregators tab only) -->
        <Button v-if="activeTab === 'agregateurs'" class="gap-2 shrink-0">
          <Plus class="w-4 h-4" />
          Ajouter un partenaire
        </Button>
      </div>
    </header>

    <!-- Tabs -->
    <CommonTabs
      v-model:activeTab="activeTab"
      :tabs="tabsDef"
      :fullWidth="false"
      mode="full-color"
      align="left"
    >
      <template #icon-agregateurs>
        <Database
          :class="activeTab === 'agregateurs' ? 'text-white' : 'text-muted-foreground'"
          class="w-4 h-4"
        />
      </template>
      <template #icon-operateurs-directs>
        <Smartphone
          :class="activeTab === 'operateurs-directs' ? 'text-white' : 'text-muted-foreground'"
          class="w-4 h-4"
        />
      </template>

      <!-- Agrégateurs tab -->
      <template #agregateurs>
        <div class="bg-white rounded-xl border border-neutral-200 p-5 mt-4">
          <div class="mb-5">
            <h2 class="text-base font-semibold">Frais des Agregateurs Partenaires</h2>
          </div>
          <CommonDataTable
            :columns="aggregatorRatesColumn"
            :data="filteredAggregators"
            :dynamic-width-columns="false"
            :total="filteredAggregators.length"
          />
        </div>
      </template>

      <!-- Opérateurs directs tab -->
      <template #operateurs-directs>
        <div class="bg-white rounded-xl border border-neutral-200 p-5 mt-4">
          <div class="mb-5">
            <h2 class="text-base font-semibold">
              Frais des Operateurs Mobile Money (Connexion Directe)
            </h2>
          </div>
          <CommonDataTable
            :columns="directOperatorRatesColumn"
            :data="filteredDirectOperators"
            :dynamic-width-columns="false"
            :total="filteredDirectOperators.length"
          />
        </div>
      </template>
    </CommonTabs>

    <!-- Info banner -->
    <div class="rounded-xl bg-primary/5 border border-primary/10 px-5 py-4 flex items-start gap-3">
      <Info class="w-4 h-4 text-primary shrink-0 mt-0.5" />
      <div>
        <p class="text-sm font-semibold text-foreground">Information sur les frais</p>
        <p class="text-xs text-muted-foreground mt-0.5">
          Les frais en pourcentage (%) sont appliques sur le montant de la transaction. Les frais
          fixes (XOF) sont ajoutes en plus du pourcentage. Ces taux sont negocies avec chaque
          partenaire et peuvent varier selon le volume de transactions.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Database, Smartphone, Plus, Info } from 'lucide-vue-next'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import SearchBar from '@/shared/components/SearchBar.vue'
import { Button } from '@/shared/components/ui/button'
import type { Tab } from '@/core/interfaces/global.interface'
import {
  useAggregatorRatesQuery,
  useDirectOperatorRatesQuery,
} from '../../composables/useAggregatorRatesQueries'
import { aggregatorRatesColumn } from '../../components/uemoa/table/aggregatorRatesColumn'
import { directOperatorRatesColumn } from '../../components/uemoa/table/directOperatorRatesColumn'

const tabsDef: Tab[] = [
  { id: 'agregateurs', label: 'Agregateurs' },
  { id: 'operateurs-directs', label: 'Operateurs directs' },
]

const activeTab = ref<string>('agregateurs')

// ─── Queries ──────────────────────────────────────────────────────────────────
const { data: aggregatorsData } = useAggregatorRatesQuery()
const { data: directData } = useDirectOperatorRatesQuery()

// ─── Filters ──────────────────────────────────────────────────────────────────
const search = ref('')
const countryFilter = ref('all')

const countryFilterOptions = computed(() => {
  const countries = [
    ...new Map((directData.value ?? []).map((op) => [op.country.id, op.country])).values(),
  ]
  return [
    { name: 'Tous les pays', value: 'all' },
    ...countries.map((c) => ({ name: c.name, value: c.id })),
  ]
})

const filteredAggregators = computed(() => {
  const items = aggregatorsData.value ?? []
  if (!search.value) return items
  return items.filter((a) => a.name.toLowerCase().includes(search.value.toLowerCase()))
})

const filteredDirectOperators = computed(() => {
  let items = directData.value ?? []
  if (search.value) {
    items = items.filter(
      (op) =>
        op.name.toLowerCase().includes(search.value.toLowerCase()) ||
        op.country.name.toLowerCase().includes(search.value.toLowerCase()),
    )
  }
  if (countryFilter.value !== 'all') {
    items = items.filter((op) => op.country.id === countryFilter.value)
  }
  return items
})
</script>
