<template>
  <section class="flex flex-col md:flex-row items-center gap-3 justify-between">
    <!-- Onglets de période prédéfinie -->
    <div class="h-10 w-fit shrink-0">
      <CommonTabs
        mode="full-color"
        v-model:active-tab="activePeriod"
        :tabs="PERIOD_TABS"
        :full-width="false"
        align="left"
      />
    </div>

    <!-- Filtre par plage de dates personnalisée -->
    <CommonDatesFilter
      :can-reset-filter="canResetFilter"
      :update-handler="onDatesApply"
      :active-period="activePeriod"
      v-model="dates"
      @reset-filter="onReset"
    />
  </section>
</template>

<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import { type DateRange } from 'reka-ui'
import { ref, watch, type Ref } from 'vue'
import type { Tab } from '@/core/interfaces/global.interface'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import CommonDatesFilter from '@/shared/components/common/commonDatesFilter.vue'

// ─── Types ──────────────────────────────────────────────────────────────────

/** Clés des périodes prédéfinies */
type PeriodKey = 'today' | 'yesterday' | 'week' | 'month'

// ─── Props ──────────────────────────────────────────────────────────────────

const { canResetFilter = true } = defineProps<{
  /** Affiche le bouton "Annuler le filtre" dans le calendrier (défaut : true) */
  canResetFilter?: boolean
}>()

// ─── Config ─────────────────────────────────────────────────────────────────

const PERIOD_TABS: Tab[] = [
  { id: 'today', label: "Aujourd'hui" },
  { id: 'yesterday', label: 'Hier' },
  { id: 'week', label: 'Semaine' },
  { id: 'month', label: 'Mois' },
]

// ─── Emits ──────────────────────────────────────────────────────────────────

const emit = defineEmits<{
  /**
   * Déclenché à chaque changement de période ou de plage de dates.
   * Vaut `null` quand le filtre est réinitialisé.
   */
  change: [dates: DateRange | null]
}>()

// ─── État interne ────────────────────────────────────────────────────────────

/**
 * Onglet de période actif.
 * Vaut '' quand une plage personnalisée est saisie via le calendrier.
 */
const activePeriod = ref<string | null>('today')

/** Plage de dates synchronisée avec CommonDatesFilter */
const dates = ref<DateRange>({
  start: undefined,
  end: undefined,
}) as Ref<DateRange>

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Calcule la DateRange correspondant à une période prédéfinie */
const computeDatesForPeriod = (period: PeriodKey): DateRange => {
  const now = new Date()
  const today = new CalendarDate(now.getFullYear(), now.getMonth() + 1, now.getDate())

  switch (period) {
    case 'today':
      return { start: today, end: today }

    case 'yesterday': {
      const yesterday = today.subtract({ days: 1 })
      return { start: yesterday, end: yesterday }
    }

    case 'week':
      return { start: today.subtract({ days: 7 }), end: today }

    case 'month':
      return { start: today.subtract({ days: 30 }), end: today }
  }
}

// ─── Handlers ────────────────────────────────────────────────────────────────

/**
 * Appelé par CommonDatesFilter quand l'utilisateur valide une plage personnalisée.
 * Désélectionne les onglets de période et émet la nouvelle plage.
 */
const onDatesApply = () => {
  // Aucun onglet actif — l'utilisateur est en mode plage personnalisée
  activePeriod.value = ''

  if (dates.value.start && dates.value.end) {
    emit('change', { ...dates.value })
  }
}

/**
 * Appelé quand le filtre est réinitialisé via CommonDatesFilter.
 * Remet l'état à zéro et émet null.
 */
const onReset = () => {
  activePeriod.value = ''
  dates.value = { start: undefined, end: undefined }
  emit('change', null)
}

// ─── Watchers ────────────────────────────────────────────────────────────────

/**
 * Quand l'onglet de période change (clic utilisateur), calcule la DateRange
 * correspondante, met à jour le calendrier et émet vers le parent.
 */
watch(
  activePeriod,
  (period) => {
    // Ignorer l'état vide (plage personnalisée en cours)
    if (!period) return

    const newDates = computeDatesForPeriod(period as PeriodKey)
    dates.value = newDates
    emit('change', newDates)
  },
  { immediate: true },
)
</script>
