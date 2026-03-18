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

      <div class="mt-3 md:mt-0">
        <commonSelect
          v-model="uemoaCountryFilter"
          title="Tous les pays UEMOA"
          :elements="uemoaCountryFilterOptions"
          defaultWidth="w-fit"
          borderColor="border-neutral-60"
        >
          <template #icon>
            <Globe class="w-4 h-4 text-muted-foreground" />
          </template>
        </commonSelect>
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

      <template #icon-settings>
        <ArrowLeftRight
          :class="activeTab === 'settings' ? 'text-white' : 'text-muted-foreground'"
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
            :data="filteredUemoaCorridors"
            :dynamic-width-columns="false"
            :total="filteredUemoaCorridors.length"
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

      <!-- Settings -->
      <template #settings>
        <div class="bg-white rounded-xl border border-neutral-200 p-5 mt-4">
          <div class="mb-5">
            <div class="flex items-center gap-2 mb-1">
              <ArrowLeftRight class="w-5 h-5 text-primary" />
              <h2 class="text-base font-semibold">Configuration des frais clients</h2>
            </div>
            <p class="text-sm text-muted-foreground">
              Paramètres de frais et limites par pays pour les utilisateurs
            </p>
          </div>
          <CommonDataTable
            :columns="settingsColumn"
            :data="filteredSettings"
            :dynamic-width-columns="false"
            :total="filteredSettings.length"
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
  useCountrySettingsQuery,
  useExternalCorridorsQuery,
  useLocalFeesQuery,
  useUemoaCorridorsQuery,
} from '../../composables/useCorridorsQueries'
import { localFeesColumn } from '../../components/uemoa/table/localFeesColumn'
import { uemoaCorridorColumn } from '../../components/uemoa/table/uemoaCorridorColumn'
import { externalCorridorColumn } from '../../components/uemoa/table/externalCorridorColumn'
import { settingsColumn } from '../../components/uemoa/table/settingsColumn'

const tabsDef: Tab[] = [
  { id: 'local', label: 'Transferts Locaux' },
  { id: 'uemoa', label: 'Transferts UEMOA' },
  { id: 'external', label: 'Hors UEMOA' },
  { id: 'settings', label: 'Settings' },
]

const activeTab = ref<string>('local')

// ─── Queries ──────────────────────────────────────────────────────────────────
const { data: localData } = useLocalFeesQuery()
const { data: uemoaData } = useUemoaCorridorsQuery()
const { data: externalData } = useExternalCorridorsQuery()
const { data: settingsData } = useCountrySettingsQuery()

// ─── Filters ──────────────────────────────────────────────────────────────────
const uemoaCountryFilter = ref<string>('all')

const uemoaCountryFilterOptions = computed(() => {
  const countries = [
    ...new Map((uemoaData.value ?? []).map((f) => [f.from_country.id, f.from_country])).values(),
  ]
  return [
    { name: 'Tous les pays UEMOA', value: 'all' },
    ...countries.map((c) => ({ name: c.name, value: c.id })),
  ]
})

const filteredLocalFees = computed(() => {
  const items = localData.value ?? []
  if (uemoaCountryFilter.value === 'all') return items
  return items.filter((f) => f.country.id === uemoaCountryFilter.value)
})

const filteredUemoaCorridors = computed(() => {
  const items = uemoaData.value ?? []
  if (uemoaCountryFilter.value === 'all') return items
  return items.filter((f) => f.from_country.id === uemoaCountryFilter.value)
})

const filteredExternalCorridors = computed(() => {
  const items = externalData.value ?? []
  if (uemoaCountryFilter.value === 'all') return items
  return items.filter((f) => f.from_country.id === uemoaCountryFilter.value)
})

const filteredSettings = computed(() => {
  const items = settingsData.value ?? []
  if (uemoaCountryFilter.value === 'all') return items
  return items.filter((s) => s.country.id === uemoaCountryFilter.value)
})
</script>
