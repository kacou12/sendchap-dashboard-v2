<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        :class="
          cn(
            'w-[260px] justify-start text-left font-normal',
            !confirmedSelection.from && 'text-muted-foreground',
          )
        "
      >
        <CalendarIcon class="mr-2 h-4 w-4" />
        {{ displayText }}
      </Button>
    </PopoverTrigger>

    <PopoverContent class="w-auto p-0" align="start">
      <div class="p-4" @mouseleave="handleMouseLeave">
        <!-- Header avec navigation -->
        <div class="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="icon"
            class="h-7 w-7"
            :disabled="leftYear <= minYear"
            @click="navigateYear('prev')"
          >
            <ChevronLeft class="h-4 w-4" />
          </Button>

          <div class="flex gap-16">
            <span class="font-semibold text-sm">{{ leftYear }}</span>
            <span class="font-semibold text-sm">{{ rightYear }}</span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            class="h-7 w-7"
            :disabled="rightYear >= maxYear"
            @click="navigateYear('next')"
          >
            <ChevronRight class="h-4 w-4" />
          </Button>
        </div>

        <!-- Grilles des mois -->
        <div class="flex gap-8">
          <!-- Année gauche -->
          <div class="grid grid-cols-4 gap-1">
            <button
              v-for="(month, index) in MONTHS"
              :key="`left-${index}`"
              :class="
                cn(
                  'h-9 w-12 text-sm rounded-md transition-colors',
                  'hover:bg-accent hover:text-accent-foreground',
                  isSelected(index, leftYear) &&
                    'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                  isInRange(index, leftYear) && 'bg-accent',
                )
              "
              @click="handleMonthClick(index, leftYear)"
              @mouseenter="handleMonthHover(index, leftYear)"
            >
              {{ month }}
            </button>
          </div>

          <!-- Année droite -->
          <div class="grid grid-cols-4 gap-1">
            <button
              v-for="(month, index) in MONTHS"
              :key="`right-${index}`"
              :class="
                cn(
                  'h-9 w-12 text-sm rounded-md transition-colors',
                  'hover:bg-accent hover:text-accent-foreground',
                  isSelected(index, rightYear) &&
                    'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                  isInRange(index, rightYear) && 'bg-accent',
                )
              "
              @click="handleMonthClick(index, rightYear)"
              @mouseenter="handleMonthHover(index, rightYear)"
            >
              {{ month }}
            </button>
          </div>
        </div>

        <!-- Bouton Apply -->
        <div class="mt-4 pt-4 border-t">
          <Button class="w-full" :disabled="!isSelectionValid" @click="handleApply">
            {{ buttonText }}
          </Button>
        </div>
      </div>
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover'
import { cn } from '@/shared/lib/utils'

interface MonthDate {
  month: number
  year: number
}

interface MonthRangeValue {
  from: MonthDate | null
  to: MonthDate | null
}

interface Props {
  modelValue?: MonthRangeValue
  minYear?: number
  maxYear?: number
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => ({ from: null, to: null }),
  minYear: 2023,
  maxYear: new Date().getFullYear(),
})

const emit = defineEmits<{
  'update:modelValue': [value: MonthRangeValue]
  apply: [from: MonthDate, to: MonthDate | null]
}>()

const MONTHS = ['Jan', 'Fev', 'Mar', 'Avr', 'Mai', 'Jui', 'Juil', 'Aou', 'Sep', 'Oct', 'Nov', 'Dec']

const isOpen = ref(false)
const leftYear = ref(new Date().getFullYear())
const rightYear = computed(() => leftYear.value + 1)

// Sélection temporaire (dans le popover)
const tempSelection = ref<MonthRangeValue>({
  from: props.modelValue?.from ?? null,
  to: props.modelValue?.to ?? null,
})

// Sélection confirmée (affichée dans l'input)
const confirmedSelection = ref<MonthRangeValue>({
  from: props.modelValue?.from ?? null,
  to: props.modelValue?.to ?? null,
})

const hoveredMonth = ref<MonthDate | null>(null)

// Sync avec modelValue externe
watch(
  () => props.modelValue,
  (newVal) => {
    confirmedSelection.value = {
      from: newVal?.from ?? null,
      to: newVal?.to ?? null,
    }
    tempSelection.value = {
      from: newVal?.from ?? null,
      to: newVal?.to ?? null,
    }
  },
  { deep: true },
)

// Reset temp selection quand le popover s'ouvre
watch(isOpen, (open) => {
  if (open) {
    tempSelection.value = {
      from: confirmedSelection.value.from,
      to: confirmedSelection.value.to,
    }
  }
})

const displayText = computed(() => {
  const { from, to } = confirmedSelection.value
  if (!from) return 'Sélection des mois'
  if (from && !to) return `${MONTHS[from.month]} ${from.year}`
  if (from && to) {
    // Si c'est le même mois, afficher juste une fois
    if (from.month === to.month && from.year === to.year) {
      return `${MONTHS[from.month]} ${from.year}`
    }
    return `${MONTHS[from.month]} ${from.year} - ${MONTHS[to.month]} ${to.year}`
  }
  return 'Sélection des mois'
})

const buttonText = computed(() => {
  const { from, to } = tempSelection.value
  if (!from) return 'Sélectionnez un mois'

  // Si même mois ou pas de "to", c'est un seul mois
  if (!to || (from.month === to.month && from.year === to.year)) {
    return 'Télécharger le rapport'
  }

  return 'Télécharger le rapport'
})

const isSelectionValid = computed(() => {
  return tempSelection.value.from !== null
})

const toMonthValue = (month: number, year: number): number => year * 12 + month

const isSelected = (month: number, year: number): boolean => {
  const { from, to } = tempSelection.value
  if (from && from.month === month && from.year === year) return true
  if (to && to.month === month && to.year === year) return true
  return false
}

const isInRange = (month: number, year: number): boolean => {
  const { from, to } = tempSelection.value
  if (!from) return false

  const current = toMonthValue(month, year)
  const fromVal = toMonthValue(from.month, from.year)

  if (to) {
    const toVal = toMonthValue(to.month, to.year)
    return current > fromVal && current < toVal
  }

  if (hoveredMonth.value) {
    const hoverVal = toMonthValue(hoveredMonth.value.month, hoveredMonth.value.year)
    const min = Math.min(fromVal, hoverVal)
    const max = Math.max(fromVal, hoverVal)
    return current > min && current < max
  }

  return false
}

const handleMonthClick = (month: number, year: number) => {
  const { from, to } = tempSelection.value
  const clicked: MonthDate = { month, year }
  const clickedVal = toMonthValue(month, year)

  if (!from || (from && to)) {
    // Nouvelle sélection
    tempSelection.value = { from: clicked, to: null }
  } else {
    // Compléter la sélection
    const fromVal = toMonthValue(from.month, from.year)

    if (clickedVal === fromVal) {
      // Même mois cliqué - on garde juste ce mois (to reste null)
      // Le bouton sera actif car from est défini
      return
    } else if (clickedVal < fromVal) {
      tempSelection.value = { from: clicked, to: from }
    } else {
      tempSelection.value = { from, to: clicked }
    }
  }
}

const handleMonthHover = (month: number, year: number) => {
  if (tempSelection.value.from && !tempSelection.value.to) {
    hoveredMonth.value = { month, year }
  }
}

const handleMouseLeave = () => {
  hoveredMonth.value = null
}

const navigateYear = (direction: 'prev' | 'next') => {
  if (direction === 'prev' && leftYear.value > props.minYear) {
    leftYear.value--
  } else if (direction === 'next' && rightYear.value < props.maxYear) {
    leftYear.value++
  }
}

const handleApply = () => {
  if (tempSelection.value.from) {
    confirmedSelection.value = {
      from: tempSelection.value.from,
      to: tempSelection.value.to,
    }
    emit('update:modelValue', confirmedSelection.value)
    emit('apply', tempSelection.value.from, tempSelection.value.to)
    isOpen.value = false
  }
}
</script>
