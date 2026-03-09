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
        <span class="text-black">{{ displayText }}</span>
      </Button>
    </PopoverTrigger>

    <PopoverContent class="w-auto p-0" align="start">
      <div class="p-4" @mouseleave="handleMouseLeave">
        <!-- Toggle Mode -->
        <div class="flex gap-2 mb-4 p-1 bg-muted rounded-lg">
          <Button
            variant="ghost"
            size="sm"
            :class="cn('flex-1', mode === 'day' && 'bg-background shadow-sm')"
            @click="mode = 'day'"
          >
            Jours
          </Button>
          <Button
            variant="ghost"
            size="sm"
            :class="cn('flex-1', mode === 'month' && 'bg-background shadow-sm')"
            @click="mode = 'month'"
          >
            Mois
          </Button>
        </div>

        <!-- Mode Jour -->
        <div v-if="mode === 'day'">
          <div class="flex items-center justify-between mb-4">
            <Button variant="ghost" size="icon" class="h-7 w-7" @click="navigateMonth('prev')">
              <ChevronLeft class="h-4 w-4" />
            </Button>

            <span class="font-semibold text-sm">
              {{ MONTHS[currentMonth] }} {{ currentYear }}
            </span>

            <Button variant="ghost" size="icon" class="h-7 w-7" @click="navigateMonth('next')">
              <ChevronRight class="h-4 w-4" />
            </Button>
          </div>

          <!-- Calendrier des jours -->
          <div class="space-y-2">
            <div class="grid grid-cols-7 gap-1">
              <div
                v-for="day in WEEKDAYS"
                :key="day"
                class="h-9 w-9 text-xs font-medium text-muted-foreground flex items-center justify-center"
              >
                {{ day }}
              </div>
            </div>
            <div class="grid grid-cols-7 gap-1">
              <div v-for="(day, index) in calendarDays" :key="index" :class="cn('h-9 w-9')">
                <button
                  v-if="day"
                  :class="
                    cn(
                      'h-9 w-9 text-sm rounded-md transition-colors',
                      'hover:bg-accent hover:text-accent-foreground',
                      isDaySelected(day) &&
                        'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                      isDayInRange(day) && 'bg-accent',
                      isDayDisabled(day) && 'opacity-50 cursor-not-allowed',
                    )
                  "
                  :disabled="isDayDisabled(day)"
                  @click="handleDayClick(day)"
                  @mouseenter="handleDayHover(day)"
                >
                  {{ day.getDate() }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Mode Mois -->
        <div v-else>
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
                    isMonthSelected(index, leftYear) &&
                      'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                    isMonthInRange(index, leftYear) && 'bg-accent',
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
                    isMonthSelected(index, rightYear) &&
                      'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                    isMonthInRange(index, rightYear) && 'bg-accent',
                  )
                "
                @click="handleMonthClick(index, rightYear)"
                @mouseenter="handleMonthHover(index, rightYear)"
              >
                {{ month }}
              </button>
            </div>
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

export interface MonthDate {
  day?: number
  month: number
  year: number
}

export interface DateRangeValue {
  from: MonthDate | null
  to: MonthDate | null
  mode: 'day' | 'month'
}

interface Props {
  modelValue?: DateRangeValue
  minYear?: number
  maxYear?: number
  defaultMode?: 'day' | 'month'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => ({ from: null, to: null, mode: 'day' }),
  minYear: 2023,
  maxYear: new Date().getFullYear(),
  defaultMode: 'day',
})

const emit = defineEmits<{
  'update:modelValue': [value: DateRangeValue]
  apply: [from: MonthDate, to: MonthDate | null, mode: 'day' | 'month']
}>()

const MONTHS = ['Jan', 'Fev', 'Mar', 'Avr', 'Mai', 'Jui', 'Juil', 'Aou', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

const isOpen = ref(false)
const mode = ref<'day' | 'month'>(props.defaultMode)

// Pour le mode mois
const leftYear = ref(new Date().getFullYear())
const rightYear = computed(() => leftYear.value + 1)

// Pour le mode jour
const currentMonth = ref(new Date().getMonth())
const currentYear = ref(new Date().getFullYear())

// Sélection temporaire (dans le popover)
const tempSelection = ref<DateRangeValue>({
  from: props.modelValue?.from ?? null,
  to: props.modelValue?.to ?? null,
  mode: props.modelValue?.mode ?? props.defaultMode,
})

// Sélection confirmée (affichée dans l'input)
const confirmedSelection = ref<DateRangeValue>({
  from: props.modelValue?.from ?? null,
  to: props.modelValue?.to ?? null,
  mode: props.modelValue?.mode ?? props.defaultMode,
})

const hoveredMonth = ref<MonthDate | null>(null)
const hoveredDay = ref<Date | null>(null)

// Calculer les jours du calendrier
const calendarDays = computed(() => {
  const year = currentYear.value
  const month = currentMonth.value
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)

  // Ajuster pour que Lundi soit le premier jour (0 = Dimanche en JS)
  let startDayOfWeek = firstDay.getDay()
  startDayOfWeek = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1

  const days: (Date | null)[] = []

  // Jours vides avant le premier jour du mois
  for (let i = 0; i < startDayOfWeek; i++) {
    days.push(null)
  }

  // Jours du mois
  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i))
  }

  return days
})

// Sync avec modelValue externe
watch(
  () => props.modelValue,
  (newVal) => {
    confirmedSelection.value = {
      from: newVal?.from ?? null,
      to: newVal?.to ?? null,
      mode: newVal?.mode ?? props.defaultMode,
    }
    tempSelection.value = {
      from: newVal?.from ?? null,
      to: newVal?.to ?? null,
      mode: newVal?.mode ?? props.defaultMode,
    }
    mode.value = newVal?.mode ?? props.defaultMode
  },
  { deep: true },
)

// Reset temp selection quand le popover s'ouvre
watch(isOpen, (open) => {
  if (open) {
    tempSelection.value = {
      from: confirmedSelection.value.from,
      to: confirmedSelection.value.to,
      mode: confirmedSelection.value.mode,
    }
    mode.value = confirmedSelection.value.mode
  }
})

// Reset selection when mode changes
watch(mode, () => {
  tempSelection.value = { from: null, to: null, mode: mode.value }
  hoveredMonth.value = null
  hoveredDay.value = null
})

// Convertir Date vers MonthDate
const dateToMonthDate = (date: Date): MonthDate => {
  return {
    day: date.getDate(),
    month: date.getMonth(),
    year: date.getFullYear(),
  }
}

// Convertir MonthDate vers Date
const monthDateToDate = (monthDate: MonthDate): Date => {
  return new Date(monthDate.year, monthDate.month, monthDate.day ?? 1)
}

// Comparer deux MonthDate
const isSameDate = (a: MonthDate, b: MonthDate, compareDay = true): boolean => {
  if (compareDay && a.day !== undefined && b.day !== undefined) {
    return a.day === b.day && a.month === b.month && a.year === b.year
  }
  return a.month === b.month && a.year === b.year
}

const formatMonthDate = (monthDate: MonthDate): string => {
  if (monthDate.day !== undefined) {
    return `${monthDate.day} ${MONTHS[monthDate.month]} ${monthDate.year}`
  }
  return `${MONTHS[monthDate.month]} ${monthDate.year}`
}

const displayText = computed(() => {
  const selection = isOpen.value ? tempSelection.value : confirmedSelection.value
  const { from, to } = selection

  if (!from) return 'Sélection des dates'

  if (mode.value === 'day') {
    if (!to) return formatMonthDate(from)
    if (isSameDate(from, to, true)) return formatMonthDate(from)
    return `${formatMonthDate(from)} - ${formatMonthDate(to)}`
  }

  if (mode.value === 'month') {
    if (!to) return formatMonthDate(from)
    if (isSameDate(from, to, false)) return formatMonthDate(from)
    return `${formatMonthDate(from)} - ${formatMonthDate(to)}`
  }

  return 'Sélection des dates'
})

const buttonText = computed(() => {
  const { from } = tempSelection.value
  if (!from) return 'Sélectionnez une date'
  return 'Télécharger le rapport'
})

const isSelectionValid = computed(() => {
  return tempSelection.value.from !== null
})

// Fonctions pour le mode jour
const isDaySelected = (day: Date): boolean => {
  const { from, to } = tempSelection.value
  if (!from) return false

  const dayMonthDate = dateToMonthDate(day)

  if (!to) {
    return isSameDate(from, dayMonthDate, true)
  }

  return isSameDate(from, dayMonthDate, true) || isSameDate(to, dayMonthDate, true)
}

const isDayInRange = (day: Date): boolean => {
  const { from, to } = tempSelection.value
  if (!from || from.day === undefined) return false

  const dayDate = day.getTime()
  const fromDate = monthDateToDate(from).getTime()

  if (to && to.day !== undefined) {
    const toDate = monthDateToDate(to).getTime()
    return dayDate > fromDate && dayDate < toDate
  }

  if (hoveredDay.value) {
    const hoverDate = hoveredDay.value.getTime()
    const min = Math.min(fromDate, hoverDate)
    const max = Math.max(fromDate, hoverDate)
    return dayDate > min && dayDate < max
  }

  return false
}

const isDayDisabled = (day: Date): boolean => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return day > today
}

const handleDayClick = (day: Date) => {
  if (isDayDisabled(day)) return

  const { from, to } = tempSelection.value
  const clicked = dateToMonthDate(day)

  if (!from || (from && to)) {
    tempSelection.value = { from: clicked, to: null, mode: 'day' }
  } else {
    const fromDate = monthDateToDate(from).getTime()
    const clickedDate = day.getTime()

    if (clickedDate === fromDate) {
      return
    } else if (clickedDate < fromDate) {
      tempSelection.value = { from: clicked, to: from, mode: 'day' }
    } else {
      tempSelection.value = { from, to: clicked, mode: 'day' }
    }
  }
}

const handleDayHover = (day: Date) => {
  if (tempSelection.value.from && !tempSelection.value.to) {
    hoveredDay.value = day
  }
}

// Fonctions pour le mode mois
const toMonthValue = (month: number, year: number): number => year * 12 + month

const isMonthSelected = (month: number, year: number): boolean => {
  const { from, to } = tempSelection.value
  if (!from) return false

  if (from.month === month && from.year === year) return true
  if (to && to.month === month && to.year === year) return true
  return false
}

const isMonthInRange = (month: number, year: number): boolean => {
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
    tempSelection.value = { from: clicked, to: null, mode: 'month' }
  } else {
    const fromVal = toMonthValue(from.month, from.year)

    if (clickedVal === fromVal) {
      return
    } else if (clickedVal < fromVal) {
      tempSelection.value = { from: clicked, to: from, mode: 'month' }
    } else {
      tempSelection.value = { from, to: clicked, mode: 'month' }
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
  hoveredDay.value = null
}

const navigateYear = (direction: 'prev' | 'next') => {
  if (direction === 'prev' && leftYear.value > props.minYear) {
    leftYear.value--
  } else if (direction === 'next' && rightYear.value < props.maxYear) {
    leftYear.value++
  }
}

const navigateMonth = (direction: 'prev' | 'next') => {
  if (direction === 'prev') {
    if (currentMonth.value === 0) {
      currentMonth.value = 11
      currentYear.value--
    } else {
      currentMonth.value--
    }
  } else {
    if (currentMonth.value === 11) {
      currentMonth.value = 0
      currentYear.value++
    } else {
      currentMonth.value++
    }
  }
}

const handleApply = () => {
  if (tempSelection.value.from) {
    confirmedSelection.value = {
      from: tempSelection.value.from,
      to: tempSelection.value.to,
      mode: mode.value,
    }
    emit('update:modelValue', confirmedSelection.value)
    emit('apply', tempSelection.value.from, tempSelection.value.to, mode.value)
    isOpen.value = false
  }
}
</script>
