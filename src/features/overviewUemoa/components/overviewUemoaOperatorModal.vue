<template>
  <CommonModal :is-height-full="true">
    <template #trigger>
      <slot name="trigger"></slot>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <img
          :src="`https://flagcdn.com/w20/${country.country_code.toLowerCase()}.png`"
          :alt="country.country_name"
          class="shadow-sm shrink-0"
        />
        <div>
          <p class="text-base font-bold font-merriweathersans">
            {{ country.country_name }} - Repartition par Operateur
          </p>
        </div>
      </div>
    </template>

    <template #content>
      <div class="space-y-5 pt-2">
        <p class="text-xs font-normal text-muted-foreground">
          Volume de collecte et transfert par operateur Mobile Money
        </p>
        <!-- Summary cards -->
        <section class="grid grid-cols-2 gap-3">
          <article
            class="rounded-xl border border-primary-50/20 bg-primary-50/10 p-3 flex flex-col justify-center"
          >
            <div class="">
              <div class="flex items-center gap-1">
                <div class="">
                  <ArrowDownLeftIcon class="w-3 h-3 text-primary-50"></ArrowDownLeftIcon>
                </div>
                <p class="text-xs text-muted-foreground">Total Collecte</p>
              </div>
              <div>
                <p class="text-base font-semibold text-foreground">
                  {{ formatAmount(country.collect_amount) }} XOF
                </p>
              </div>
            </div>
          </article>
          <article
            class="rounded-xl border border-primary-50/20 bg-primary-50/10 p-3 flex flex-col justify-center"
          >
            <div class="">
              <div class="flex items-center gap-1">
                <div class="">
                  <ArrowUpRightIcon class="w-3 h-3 text-primary-50"></ArrowUpRightIcon>
                </div>
                <p class="text-xs text-muted-foreground">Total Transfert</p>
              </div>
              <div>
                <p class="text-base font-semibold text-foreground">
                  {{ formatAmount(country.collect_amount) }} XOF
                </p>
              </div>
            </div>
          </article>
        </section>

        <!-- Operators section -->
        <section>
          <div class="flex items-center gap-2 mb-3">
            <Smartphone class="w-4 h-4 text-muted-foreground" />
            <p class="text-sm font-medium text-foreground">Repartition par Operateur</p>
          </div>

          <div v-if="operators.length" class="space-y-3">
            <div
              v-for="op in operators"
              :key="op.operator_name"
              class="rounded-xl border border-border bg-secondary/50 p-4 space-y-3"
            >
              <!-- Operator header -->
              <article class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white text-xs font-bold"
                    :style="{ backgroundColor: op.operator_color }"
                  >
                    {{ op.operator_code }}
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-foreground">{{ op.operator_name }}</p>
                    <p class="text-xs text-muted-foreground">
                      {{ op.volume_percentage.toFixed(1) }}% du volume total
                    </p>
                  </div>
                </div>
                <span
                  class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-secondary border border-border text-neutral-600"
                >
                  {{ op.transaction_count.toLocaleString('fr-FR') }} tx
                </span>
              </article>

              <!-- Collect / Transfer amounts -->
              <article class="grid grid-cols-2 gap-3 pt-1 border-t border-neutral-100">
                <OverviewRepartitionCell :amount="op.collect_amount" type="collect" />
                <OverviewRepartitionCell :amount="op.transfer_amount" type="transfer" />
                <!-- <OverviewUemoaCollectTransfertCell :amount="op.collect_amount" type="collect" />
                <OverviewUemoaCollectTransfertCell :amount="op.transfer_amount" type="transfer" /> -->
              </article>
            </div>
          </div>

          <div v-else class="text-sm text-muted-foreground text-center py-6">
            Aucun opérateur disponible
          </div>
        </section>
      </div>
    </template>

    <template #footer>
      <slot name="footer"></slot>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import OverviewUemoaCollectTransfertCell from './overviewUemoaCollectTransfertCell.vue'
import type { OverviewUemoaCountryStats } from '../services/overview-uemoa-type'
import { OVERVIEW_UEMOA_COUNTRY_DETAIL_MOCK } from '../services/overview-uemoa-constants'
import { ArrowDownLeftIcon, ArrowUpRightIcon, Smartphone } from 'lucide-vue-next'
import OverviewRepartitionCell from './overviewRepartitionCell.vue'

const props = defineProps<{
  country: OverviewUemoaCountryStats
}>()

const operators = computed(
  () => OVERVIEW_UEMOA_COUNTRY_DETAIL_MOCK[props.country.country_code]?.operators ?? [],
)

function formatAmount(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Mrd`
  }
  if (amount >= 1_000_000) {
    return `${Math.round(amount / 1_000_000)} M`
  }
  return new Intl.NumberFormat('fr-FR').format(amount)
}
</script>
