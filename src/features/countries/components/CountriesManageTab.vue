<template>
  <section class="max-w-6xl mx-auto space-y-5 pt-4 pb-10">
    <!-- Header -->
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h2 class="text-xl font-bold font-merriweathersans">Gestion des pays</h2>
        <p class="text-sm text-muted-foreground">
          Configurez les pays, leurs opérateurs et leurs régions
        </p>
      </div>
      <AddCountryModal>
        <Button class="gap-2 mt-3 md:mt-0">
          <Plus class="w-4 h-4" />
          Nouveau pays
        </Button>
      </AddCountryModal>
    </header>

    <!-- Stats -->
    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in statsCards"
        :key="stat.title"
        class="bg-white rounded-xl border border-neutral-200"
      >
        <UemoaStatsCard :title="stat.title" :value="stat.value" :icon-bg-color="stat.iconBg">
          <template #icon>
            <component :is="stat.icon" :size="20" :class="stat.iconClass" />
          </template>
        </UemoaStatsCard>
      </div>
    </section>

    <!-- Country list -->
    <section class="bg-white rounded-xl border border-neutral-200 p-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="text-base font-semibold">Liste des pays configurés</h3>
          <p class="text-xs text-muted-foreground">Cliquez sur un pays pour gérer ses opérateurs</p>
        </div>
        <SearchBar v-model="search" class="w-full sm:w-60" />
      </div>

      <Accordion
        type="multiple"
        :default-value="REGIONS_CONFIG.map((r) => r.value)"
        class="space-y-3"
      >
        <AccordionItem
          v-for="region in REGIONS_CONFIG"
          :key="region.value"
          :value="region.value"
          class="rounded-xl border border-neutral-200 px-5 overflow-hidden"
        >
          <AccordionTrigger class="hover:no-underline py-4">
            <div class="flex items-center gap-4 w-full">
              <div class="flex-1 text-left">
                <h4 class="text-sm font-semibold text-foreground">
                  {{ region.emoji }} {{ region.label }}
                </h4>
                <p class="text-xs text-muted-foreground mt-0.5">
                  {{ REGION_DESCRIPTIONS[region.value] }}
                </p>
              </div>
              <div class="flex items-center gap-2 mr-3">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600"
                >
                  {{ getRegionCountries(region.value).length }} pays
                </span>
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100"
                >
                  {{ getRegionCountries(region.value).length }} actifs
                </span>
                <span
                  class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
                >
                  {{ region.currency }}
                </span>
              </div>
            </div>
          </AccordionTrigger>

          <AccordionContent class="pb-4">
            <div
              v-if="getRegionCountries(region.value).length === 0"
              class="py-6 text-center text-sm text-muted-foreground"
            >
              Aucun pays dans cette région
            </div>

            <CountriesCountryList :countries="getRegionCountries(region.value)" :region="region" />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <section v-if="allEmpty" class="py-10 text-center">
        <Globe class="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
        <p class="text-sm text-muted-foreground">Aucun pays trouvé</p>
      </section>
    </section>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Globe, Plus, CheckCircle, Map, Building } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import AddCountryModal from './addCountryModal.vue'
import CountriesCountryList from './CountriesCountryList.vue'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import SearchBar from '@/shared/components/SearchBar.vue'
import { useCountryFiltersQuery } from '@/features/countries/composables/useCountryQueries'
import { REGIONS_CONFIG, getCountryRegion } from '@/core/config/region/regions.config'
import type { Region } from '@/core/config/region/region.types'
import type { CountryResponse } from '../services/countries-type'

// ─── Constants ────────────────────────────────────────────────────────────────
const REGION_DESCRIPTIONS: Record<Region, string> = {
  uemoa: 'Zone XOF · Transferts inter-réseaux UEMOA',
  cemac: 'Zone XAF · Transferts inter-réseaux CEMAC',
  europe: 'Zone EUR · Transferts Europe vers Afrique',
  canada: 'Zone CAD · Transferts Canada vers Afrique',
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const { data: countriesData } = useCountryFiltersQuery()

// ─── Search ───────────────────────────────────────────────────────────────────
const search = ref('')

// ─── Filtered & grouped ───────────────────────────────────────────────────────
const filteredCountries = computed<CountryResponse[]>(() => {
  const items = countriesData.value?.items ?? []
  if (!search.value) return items
  const q = search.value.toLowerCase()
  return items.filter(
    (c) => c.name.toLowerCase().includes(q) || c.iso_code.toLowerCase().includes(q),
  )
})

function getRegionCountries(regionValue: Region): CountryResponse[] {
  return filteredCountries.value.filter(
    (c) => getCountryRegion({ name: c.name, iso_code: c.iso_code }) === regionValue,
  )
}

const allEmpty = computed(() =>
  REGIONS_CONFIG.every((r) => getRegionCountries(r.value).length === 0),
)

// ─── Stats ────────────────────────────────────────────────────────────────────
const stats = computed(() => ({
  total: countriesData.value?.total ?? 0,
  actives: countriesData.value?.items?.length ?? 0,
  regions: REGIONS_CONFIG.length,
  agregateurs: 0,
}))

const statsCards = computed(() => [
  {
    title: 'Total Pays',
    value: stats.value.total,
    icon: Globe,
    iconBg: 'bg-primary/10',
    iconClass: 'text-primary',
  },
  {
    title: 'Pays Actifs',
    value: stats.value.actives,
    icon: CheckCircle,
    iconBg: 'bg-emerald-500/10',
    iconClass: 'text-emerald-600',
  },
  {
    title: 'Regions',
    value: stats.value.regions,
    icon: Map,
    iconBg: 'bg-blue-500/10',
    iconClass: 'text-blue-600',
  },
  {
    title: 'Agregateurs',
    value: stats.value.agregateurs,
    icon: Building,
    iconBg: 'bg-orange-500/10',
    iconClass: 'text-orange-500',
  },
])
</script>
