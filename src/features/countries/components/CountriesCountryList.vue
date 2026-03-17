<template>
  <Accordion type="multiple" class="space-y-2">
    <AccordionItem
      v-for="country in countries"
      :key="country.id"
      :value="country.id"
      class="border border-neutral-200 rounded-lg overflow-hidden"
    >
      <div class="items-center gap-3 px-4 w-full">
        <AccordionTrigger class="hover:no-underline py-3 gap-3">
          <article class="w-full">
            <section class="flex items-center gap-3 justify-between w-full">
              <img
                v-if="country.flag"
                :src="country.flag"
                :alt="country.iso_code"
                class="w-7 h-5 object-cover rounded-sm shadow-sm shrink-0"
              />
              <div class="min-w-0 flex-1 text-left">
                <p class="text-sm font-medium truncate">{{ country.name }}</p>
                <p class="text-xs text-muted-foreground">
                  {{ country.iso_code }} • {{ region.currency }} • {{ region.value }}
                </p>
              </div>

              <span
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-white shrink-0"
              >
                Actif
              </span>
            </section>
            <!-- Opérateurs actifs (selectionnés) -->
            <section class="hidden md:flex items-center gap-1 flex-wrap w-[70%]">
              <span
                v-for="op in getCountryActiveOperators(country.id)"
                :key="op"
                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border border-neutral-200 bg-neutral-200"
              >
                <Wifi class="w-3 h-3 text-muted-foreground" /> {{ op }}
              </span>
            </section>
          </article>
        </AccordionTrigger>
        <!-- <button class="p-1 hover:bg-red-50 rounded shrink-0" @click.stop>
          <Trash2 class="w-4 h-4 text-red-400" />
        </button> -->
      </div>

      <AccordionContent class="border-t border-neutral-200 px-4 py-3">
        <p class="text-xs font-semibold flex items-center gap-1.5 mb-2">
          <Wifi class="w-3.5 h-3.5" /> Opérateurs Mobile Money
        </p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="op in MOBILE_OPERATORS"
            :key="op"
            @click="toggleOperator(country.id, op)"
            :class="[
              'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border transition-colors',
              getCountryActiveOperators(country.id).includes(op)
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-neutral-600 border-neutral-200 hover:border-primary/40',
            ]"
          >
            <span>{{ getCountryActiveOperators(country.id).includes(op) ? '×' : '+' }}</span>
            {{ op }}
          </button>
        </div>
        <p class="text-xs text-muted-foreground mt-2">
          Cliquez sur un opérateur pour activer/désactiver.
        </p>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Wifi, Trash2 } from 'lucide-vue-next'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion'
import type { RegionConfig } from '@/core/config/region/region.types'
import type { CountryResponse } from '../services/countries-type'

defineProps<{
  countries: CountryResponse[]
  region: RegionConfig
}>()

const MOBILE_OPERATORS = [
  'Orange Money',
  'MTN MoMo',
  'Wave',
  'Airtel Money',
  'Moov Money',
  'Free Money',
  'Wizall Money',
]

const operatorsState = reactive<Record<string, string[]>>({})

function getCountryActiveOperators(countryId: string): string[] {
  return operatorsState[countryId] ?? []
}

function toggleOperator(countryId: string, op: string) {
  if (!operatorsState[countryId]) operatorsState[countryId] = []
  const idx = operatorsState[countryId].indexOf(op)
  if (idx === -1) {
    operatorsState[countryId].push(op)
  } else {
    operatorsState[countryId].splice(idx, 1)
  }
}
</script>
