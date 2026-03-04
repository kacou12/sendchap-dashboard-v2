<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h1 class="text-xl font-bold font-merriweathersans">Frais de Transfert</h1>
        <p class="text-sm text-muted-foreground">
          Configuration des frais locaux et internationaux par pays
        </p>
      </div>

      <!-- Country filter (local tab) / Zone filter (external tab) -->
      <div class="mt-3 md:mt-0">
        <commonSelect
          v-if="activeTab === 'local'"
          v-model="countryFilter"
          title="Tous les pays UEMOA"
          :elements="countryFilterOptions"
          defaultWidth="w-fit"
          borderColor="border-neutral-60"
        >
          <template #icon>
            <Globe class="w-4 h-4 text-muted-foreground" />
          </template>
        </commonSelect>

        <commonSelect
          v-else-if="activeTab === 'external'"
          v-model="zoneFilter"
          title="Toutes les zones"
          :elements="zoneFilterOptions"
          defaultWidth="w-fit"
          borderColor="border-neutral-60"
        />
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
      <template #icon-local>
        <MapPin
          :class="activeTab === 'local' ? 'text-white' : 'text-muted-foreground'"
          class="w-4 h-4 text-muted-foreground"
        />
      </template>

      <template #icon-external>
        <ArrowRightLeftIcon
          :class="activeTab === 'external' ? 'text-white' : 'text-muted-foreground'"
          class="w-4 h-4 text-muted-foreground"
        />
      </template>

      <template #icon-uemoa>
        <Globe
          :class="activeTab === 'uemoa' ? 'text-white' : 'text-muted-foreground'"
          class="w-4 h-4 text-muted-foreground"
        />
      </template>

      <!-- Transferts Locaux -->
      <template #local>
        <div class="bg-white rounded-xl border border-neutral-200 p-5 mt-4">
          <div class="mb-5">
            <div class="flex items-center gap-2 mb-1">
              <MapPin class="w-5 h-5 text-primary" />
              <h2 class="text-base font-semibold">Frais de Transfert Locaux</h2>
            </div>
            <p class="text-sm text-muted-foreground">
              Frais appliques aux transferts effectues a l'interieur d'un meme pays
            </p>
          </div>
          <CommonDataTable
            :columns="localFeesColumn"
            :data="filteredLocalFees"
            :dynamic-width-columns="false"
            :total="filteredLocalFees.length"
          />
        </div>
      </template>

      <!-- Transferts UEMOA -->
      <template #uemoa>
        <div class="bg-white rounded-xl border border-neutral-200 p-5 mt-4">
          <div class="mb-5">
            <div class="flex items-center gap-2 mb-1">
              <Globe class="w-5 h-5 text-primary" />
              <h2 class="text-base font-semibold">Frais de Transfert Internationaux</h2>
            </div>
            <p class="text-sm text-muted-foreground">
              Frais appliques aux transferts entre pays de la zone UEMOA
            </p>
          </div>
          <CommonDataTable
            :columns="uemoaCorridorColumn"
            :data="uemoaData ?? []"
            :dynamic-width-columns="false"
            :total="uemoaData?.length ?? 0"
          />
        </div>
      </template>

      <!-- Hors UEMOA -->
      <template #external>
        <div class="bg-white rounded-xl border border-neutral-200 p-5 mt-4">
          <div class="mb-5">
            <div class="flex items-center gap-2 mb-1">
              <ArrowLeftRight class="w-5 h-5 text-primary" />
              <h2 class="text-base font-semibold">Transferts Hors UEMOA</h2>
            </div>
            <p class="text-sm text-muted-foreground">
              Frais appliques aux transferts vers les pays hors zone UEMOA
            </p>
          </div>
          <CommonDataTable
            :columns="externalCorridorColumn"
            :data="filteredExternalCorridors"
            :dynamic-width-columns="false"
            :total="filteredExternalCorridors.length"
          />
        </div>
      </template>
    </CommonTabs>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { MapPin, Globe, ArrowLeftRight, ArrowRightLeftIcon } from 'lucide-vue-next'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import type { Tab } from '@/core/interfaces/global.interface'
import {
  useExternalCorridorsQuery,
  useLocalFeesQuery,
  useUemoaCorridorsQuery,
} from '../../composables/useCorridorsQueries'
import { localFeesColumn } from '../../components/uemoa/table/localFeesColumn'
import { uemoaCorridorColumn } from '../../components/uemoa/table/uemoaCorridorColumn'
import { externalCorridorColumn } from '../../components/uemoa/table/externalCorridorColumn'

const tabsDef: Tab[] = [
  { id: 'local', label: 'Transferts Locaux' },
  { id: 'uemoa', label: 'Transferts UEMOA' },
  { id: 'external', label: 'Hors UEMOA' },
]

const activeTab = ref<string>('local')

// ─── Queries ──────────────────────────────────────────────────────────────────
const { data: localData } = useLocalFeesQuery()
const { data: uemoaData } = useUemoaCorridorsQuery()
const { data: externalData } = useExternalCorridorsQuery()

// ─── Filters ──────────────────────────────────────────────────────────────────
const countryFilter = ref<string>('all')
const zoneFilter = ref<string>('all')

const countryFilterOptions = computed(() => {
  const countries = [
    ...new Map((localData.value ?? []).map((f) => [f.country.id, f.country])).values(),
  ]
  return [
    { name: 'Tous les pays UEMOA', value: 'all' },
    ...countries.map((c) => ({ name: c.name, value: c.id })),
  ]
})

const zoneFilterOptions = computed(() => {
  const zones = [...new Set((externalData.value ?? []).map((f) => f.zone))]
  return [{ name: 'Toutes les zones', value: 'all' }, ...zones.map((z) => ({ name: z, value: z }))]
})

const filteredLocalFees = computed(() => {
  const items = localData.value ?? []
  if (countryFilter.value === 'all') return items
  return items.filter((f) => f.country.id === countryFilter.value)
})

const filteredExternalCorridors = computed(() => {
  const items = externalData.value ?? []
  if (zoneFilter.value === 'all') return items
  return items.filter((f) => f.zone === zoneFilter.value)
})
</script>
