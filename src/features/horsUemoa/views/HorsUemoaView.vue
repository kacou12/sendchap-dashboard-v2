<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h1 class="text-xl font-bold font-merriweathersans">Destinations Hors UEMOA</h1>
        <p class="text-sm text-muted-foreground">
          Gestion des frais vers les destinations internationales hors zone UEMOA
        </p>
      </div>
      <CreateHorsUemoaModal class="mt-3 md:mt-0" />
    </header>

    <!-- Filters (above stats) -->
    <section class="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      <SearchBar v-model="search" class="w-full sm:w-[260px]" />

      <CommonSelect
        v-model="zoneFilter"
        title="Toutes les zones"
        :elements="zoneFilterOptions"
        defaultWidth="w-fit"
        borderColor="border-neutral-60"
      />

      <CommonSelect
        v-model="statusFilter"
        title="Tous les statuts"
        :elements="statusFilterOptions"
        defaultWidth="w-fit"
        borderColor="border-neutral-60"
      />
    </section>

    <!-- Stats -->
    <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <UemoaStatsCard title="Total destinations" :value="stats.total" icon-bg-color="bg-primary/10">
        <template #icon>
          <Globe :size="20" class="text-primary" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard
        title="Destinations actives"
        :value="stats.actives"
        icon-bg-color="bg-emerald-500/10"
      >
        <template #icon>
          <CheckCircle :size="20" class="text-emerald-600" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard title="En attente" :value="stats.pending" icon-bg-color="bg-orange-500/10">
        <template #icon>
          <Clock :size="20" class="text-orange-500" />
        </template>
      </UemoaStatsCard>

      <UemoaStatsCard
        title="Zones actives"
        :value="stats.zonesActives"
        icon-bg-color="bg-blue-500/10"
      >
        <template #icon>
          <Map :size="20" class="text-blue-600" />
        </template>
      </UemoaStatsCard>
    </section>

    <!-- Zones as accordions -->
    <div class="space-y-3">
      <Accordion
        type="multiple"
        :default-value="HORS_UEMOA_ZONES.map((z) => z.id)"
        class="space-y-3"
      >
        <AccordionItem
          v-for="zone in HORS_UEMOA_ZONES"
          :key="zone.id"
          :value="zone.id"
          class="bg-white rounded-xl border border-neutral-200 px-5 overflow-hidden"
        >
          <AccordionTrigger class="hover:no-underline py-4">
            <div class="flex items-center gap-4 w-full">
              <div class="flex-1 text-left">
                <h2 class="text-base font-semibold text-foreground">{{ zone.label }}</h2>
                <p class="text-xs text-muted-foreground mt-0.5">{{ zone.description }}</p>
              </div>
              <div class="flex items-center gap-2 mr-3">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600"
                >
                  {{ getZoneDestinations(zone.id).length }} pays
                </span>
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100"
                >
                  {{ getZoneActiveCount(zone.id) }} actifs
                </span>
                <span
                  class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
                >
                  {{ zone.currency }}
                </span>
              </div>
            </div>
          </AccordionTrigger>

          <AccordionContent class="pb-4">
            <CommonDataTable
              :columns="horsUemoaColumn"
              :data="getZoneDestinations(zone.id)"
              :dynamic-width-columns="false"
              :total="getZoneDestinations(zone.id).length"
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <!-- Empty state when all filtered out -->
      <section
        v-if="allFilteredEmpty"
        class="bg-white rounded-xl border border-neutral-200 p-10 text-center"
      >
        <Globe class="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
        <p class="text-sm text-muted-foreground">Aucune destination trouvée</p>
      </section>
    </div>

    <!-- Info banner -->
    <section
      class="rounded-xl bg-primary/5 border border-primary/10 px-5 py-4 flex items-start gap-3"
    >
      <Info class="w-4 h-4 text-primary shrink-0 mt-0.5" />
      <div>
        <p class="text-sm font-semibold text-foreground">Information sur les frais</p>
        <p class="text-xs text-muted-foreground mt-0.5">
          Les frais fixes (XOF) sont appliqués à chaque transaction. Les frais variables (%) sont
          calculés sur le montant envoyé. Les destinations en attente nécessitent une validation
          avant d'être opérationnelles.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Globe, CheckCircle, Clock, Map, Info } from 'lucide-vue-next'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import SearchBar from '@/shared/components/SearchBar.vue'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import { useHorsUemoaDestinationsQuery } from '../composables/useHorsUemoaQueries'
import { horsUemoaColumn } from '../components/table/horsUemoaColumn'
import CreateHorsUemoaModal from '../components/modals/createHorsUemoaModal.vue'
import { HORS_UEMOA_ZONES, type HorsUemoaZone } from '../services/hors-uemoa-type'

const { data } = useHorsUemoaDestinationsQuery()

// ─── Filters ──────────────────────────────────────────────────────────────────
const search = ref('')
const zoneFilter = ref('all')
const statusFilter = ref('all')

const zoneFilterOptions = [
  { name: 'Toutes les zones', value: 'all' },
  ...HORS_UEMOA_ZONES.map((z) => ({ name: z.label, value: z.id })),
]

const statusFilterOptions = [
  { name: 'Tous les statuts', value: 'all' },
  { name: 'Actif', value: 'active' },
  { name: 'En attente', value: 'pending' },
  { name: 'Inactif', value: 'inactive' },
]

const filteredDestinations = computed(() => {
  let items = data.value ?? []

  if (search.value) {
    const q = search.value.toLowerCase()
    items = items.filter(
      (d) =>
        d.country_name.toLowerCase().includes(q) ||
        d.iso_code.toLowerCase().includes(q) ||
        d.partner.name.toLowerCase().includes(q),
    )
  }

  if (zoneFilter.value !== 'all') {
    items = items.filter((d) => d.zone === zoneFilter.value)
  }

  if (statusFilter.value !== 'all') {
    items = items.filter((d) => d.status === statusFilter.value)
  }

  return items
})

function getZoneDestinations(zoneId: HorsUemoaZone) {
  return filteredDestinations.value.filter((d) => d.zone === zoneId)
}

function getZoneActiveCount(zoneId: HorsUemoaZone) {
  return filteredDestinations.value.filter((d) => d.zone === zoneId && d.status === 'active').length
}

const allFilteredEmpty = computed(() =>
  HORS_UEMOA_ZONES.every((z) => getZoneDestinations(z.id).length === 0),
)

// ─── Stats ────────────────────────────────────────────────────────────────────
const stats = computed(() => {
  const all = data.value ?? []
  const zonesWithActive = new Set(all.filter((d) => d.status === 'active').map((d) => d.zone))
  return {
    total: all.length,
    actives: all.filter((d) => d.status === 'active').length,
    pending: all.filter((d) => d.status === 'pending').length,
    zonesActives: zonesWithActive.size,
  }
})
</script>
