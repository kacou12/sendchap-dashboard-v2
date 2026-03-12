<template>
  <div class="px-4 space-y-4">
    <!-- Header -->
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
      <section>
        <h1 class="text-xl font-bold font-merriweathersans">Coffres d'Épargne</h1>
        <p class="text-sm text-muted-foreground">Gestion des coffres bloqués et rémunérés par jour</p>
      </section>
      <section class="flex gap-2">
        <ConfigureTauxModal :types="types" @done="() => {}" />
        <CreateSavingsModal :types="types" @done="() => {}" />
      </section>
    </header>

    <!-- Stats cards -->
    <section>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <UemoaStatsCard title="Total coffres" :value="stats.total_coffres" icon-bg-color="bg-primary/10">
          <template #icon><PiggyBank :size="20" class="text-primary" /></template>
        </UemoaStatsCard>
        <UemoaStatsCard title="Coffres actifs" :value="stats.coffres_actifs" icon-bg-color="bg-emerald-500/10">
          <template #icon><CheckCircle :size="20" class="text-emerald-600" /></template>
        </UemoaStatsCard>
        <UemoaStatsCard
          title="Total dépôts"
          :value="formatAmountCompact(stats.total_depots) + ' XOF'"
          icon-bg-color="bg-blue-500/10"
        >
          <template #icon><Banknote :size="20" class="text-blue-600" /></template>
        </UemoaStatsCard>
        <UemoaStatsCard
          title="Intérêts versés"
          :value="formatAmountCompact(stats.interests_verses) + ' XOF'"
          icon-bg-color="bg-orange-500/10"
        >
          <template #icon><CircleDollarSign :size="20" class="text-orange-500" /></template>
        </UemoaStatsCard>
        <UemoaStatsCard
          title="Taux moyen"
          :value="stats.taux_moyen + '%'"
          icon-bg-color="bg-purple-500/10"
        >
          <template #icon><TrendingUp :size="20" class="text-purple-600" /></template>
        </UemoaStatsCard>
      </div>
    </section>

    <!-- Tabs -->
    <CommonTabs
      :tabs="tabs"
      v-model:active-tab="activeTab"
      :full-width="false"
      align="left"
    >
      <!-- ===================== Coffres clients ===================== -->
      <template #coffres-clients>
        <div class="space-y-4 mt-4">
          <!-- Filters -->
          <section class="bg-white border rounded-xl p-3 flex flex-wrap gap-3 items-center">
            <SearchBar
              v-model="filters.query"
              placeholder="Rechercher par nom, téléphone ou ID..."
              class="flex-1 min-w-[200px]"
              :is-loading="false"
            />
            <CommonSelect
              v-model="filters.status"
              title="Tous les statuts"
              border-color="border-neutral-60"
              :elements="statusOptions"
            />
            <CommonSelect
              v-model="filters.type_id"
              title="Tous les types"
              border-color="border-neutral-60"
              :elements="typeOptions"
            />
            <CommonSelect
              v-model="filters.country"
              title="Tous les pays"
              border-color="border-neutral-60"
              :elements="countryOptions"
            />
          </section>

          <!-- Table -->
          <CommonDataTable
            :columns="columns"
            :data="data.items"
            :total="data.metadata.count"
            :default-page="filters.page"
            :dynamic-width-columns="false"
            @prev-page="filters.page = Math.max(1, filters.page - 1)"
            @next-page="filters.page = filters.page + 1"
            @go-to-page="(p) => (filters.page = p)"
          />
        </div>
      </template>

      <!-- ===================== Types de coffres ===================== -->
      <template #types-coffres>
        <div class="mt-4">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SavingsAccountTypeCard
              v-for="type in types"
              :key="type.id"
              :type="type"
              @toggle="handleToggleType"
            />
          </div>
        </div>
      </template>
    </CommonTabs>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Banknote,
  CheckCircle,
  CircleDollarSign,
  PiggyBank,
  TrendingUp,
} from 'lucide-vue-next'

import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import SearchBar from '@/shared/components/SearchBar.vue'

import { createSavingsAccountColumns } from '../components/table/savings-account-column'
import SavingsAccountTypeCard from '../components/SavingsAccountTypeCard.vue'
import CreateSavingsModal from '../components/modals/CreateSavingsModal.vue'
import ConfigureTauxModal from '../components/modals/ConfigureTauxModal.vue'

import { useSavingsAccountQueries, useSavingsAccountTypeMutations } from '../composables/useSavingsAccountQueries'

// --- Composables ---
const { data, stats, types, filters } = useSavingsAccountQueries()
const { toggleType } = useSavingsAccountTypeMutations()

// --- Tabs ---
const activeTab = ref('coffres-clients')
const tabs = [
  { id: 'coffres-clients', label: 'Coffres clients' },
  { id: 'types-coffres', label: 'Types de coffres' },
]

// --- Columns ---
const columns = computed(() => createSavingsAccountColumns())

// --- Type handlers ---
const handleToggleType = async (typeId: string, active: boolean) => {
  await toggleType(typeId, active)
}

// --- Filter options ---
const statusOptions = [
  { name: 'Tous les statuts', value: 'all' },
  { name: 'Actif', value: 'active' },
  { name: 'Terminé', value: 'completed' },
  { name: 'Suspendu', value: 'suspended' },
]

const typeOptions = computed(() => [
  { name: 'Tous les types', value: 'all' },
  ...types.value.map((t) => ({ name: t.name, value: t.id })),
])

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

// --- Formatting ---
const formatAmountCompact = (v: number) => {
  if (v >= 1_000_000) return new Intl.NumberFormat('fr-FR').format(Math.round(v / 1000)) + ' 000'
  return new Intl.NumberFormat('fr-FR').format(v)
}
</script>
