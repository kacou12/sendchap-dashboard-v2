<template>
  <Accordion
    type="multiple"
    :default-value="countries.map((c) => c.country_code)"
    class="space-y-3"
  >
    <AccordionItem
      v-for="country in countries"
      :key="country.country_code"
      :value="country.country_code"
      class="bg-white rounded-xl overflow-hidden border-0"
    >
      <AccordionTrigger
        :enable-arrow="false"
        class="hover:no-underline py-4 px-4 bg-secondary/50 rounded-xl border border-border"
      >
        <section class="flex items-center gap-3 w-full">
          <img
            :src="`https://flagcdn.com/w20/${country.country_code.toLowerCase()}.png`"
            :alt="country.country_name"
            class="shadow-sm shrink-0"
          />
          <article class="flex-1 text-left">
            <h2 class="text-sm font-semibold text-foreground">{{ country.country_name }}</h2>
            <p class="text-xs text-muted-foreground mt-0.5">
              {{ country.operators.length }} operateur{{ country.operators.length > 1 ? 's' : '' }}
            </p>
          </article>

          <article class="hidden md:flex items-center gap-8 mr-3">
            <div class="text-center">
              <p class="text-xs text-muted-foreground">Collecte</p>
              <p class="text-sm font-semibold text-foreground">
                {{ formatAmount(country.collect_amount) }}
              </p>
            </div>
            <div class="text-center">
              <p class="text-xs text-muted-foreground">Transfert</p>
              <p class="text-sm font-semibold text-foreground">
                {{ formatAmount(country.transfer_amount) }}
              </p>
            </div>
            <div class="text-center">
              <p class="text-xs text-muted-foreground">Transactions</p>
              <p class="text-sm font-semibold text-foreground">
                {{ country.transaction_count.toLocaleString('fr-FR') }}
              </p>
            </div>
          </article>
        </section>
      </AccordionTrigger>

      <AccordionContent class="pb-4 ml-4 my-3">
        <div class="space-y-2">
          <section
            v-for="op in country.operators"
            :key="op.operator_code"
            class="flex items-center gap-3 py-3 px-3 border border-border rounded-xl"
          >
            <!-- Avatar -->
            <article
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white text-xs font-bold"
              :style="{ backgroundColor: op.operator_color }"
            >
              {{ op.operator_code }}
            </article>

            <p class="flex-1 text-sm text-foreground min-w-0 truncate">{{ op.operator_name }}</p>

            <!-- Collecte -->
            <article class="hidden sm:flex items-center gap-1 w-[20%]">
              <ArrowDownLeftIcon class="w-3 h-3 text-blue-500" />
              <span class="text-sm font-medium text-foreground">
                {{ formatAmount(op.collect_amount) }} XOF
              </span>
            </article>

            <!-- Transfert -->
            <article class="hidden sm:flex items-center w-[12%] gap-1">
              <ArrowUpRightIcon class="w-3 h-3 text-emerald-500" />
              <span class="text-sm font-medium text-foreground">
                {{ formatAmount(op.transfer_amount) }} XOF
              </span>
            </article>

            <!-- Transactions -->
            <span class="hidden md:block text-xs text-muted-foreground w-[5%]">
              {{ op.transaction_count.toLocaleString('fr-FR') }} tx
            </span>

            <!-- Evolution -->
            <span
              class="text-xs font-medium px-2 py-0.5 rounded-full shrink-0 w-[5%]"
              :class="
                op.evolution >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
              "
            >
              {{ op.evolution >= 0 ? '+' : '' }}{{ op.evolution.toFixed(1) }}%
            </span>

            <!-- Eye → Operator modal -->
            <RepartitionUemoaOperatorModal
              v-if="operatorSummaries[op.operator_code]"
              :operator="operatorSummaries[op.operator_code]!"
            >
              <template #trigger>
                <div class="group w-[3%]">
                  <button
                    type="button"
                    class="p-1.5 rounded-md group-hover:bg-primary-50 text-muted-foreground transition-colors shrink-0 border border-border group-hover:border-primary"
                  >
                    <Eye class="w-4 h-4 text-black group-hover:text-white" />
                  </button>
                </div>
              </template>
            </RepartitionUemoaOperatorModal>
          </section>
        </div>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>

<script setup lang="ts">
import { ArrowDownLeftIcon, ArrowUpRightIcon, Eye } from 'lucide-vue-next'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion'
import RepartitionUemoaOperatorModal from './repartitionUemoaOperatorModal.vue'
import type {
  RepartitionUemoaCountry,
  RepartitionUemoaOperatorSummary,
} from '../services/repartition-uemoa-type'

defineProps<{
  countries: RepartitionUemoaCountry[]
  operatorSummaries: Record<string, RepartitionUemoaOperatorSummary>
}>()

function formatAmount(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Mrd`
  }
  if (amount >= 1_000_000) {
    return `${Math.round(amount / 1_000_000)} M`
  }
  return new Intl.NumberFormat('fr-FR').format(amount)
}
</script>
