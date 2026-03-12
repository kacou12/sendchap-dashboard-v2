<template>
  <CommonModal v-model:open="open" :is-height-full="true">
    <template #trigger>
      <slot name="trigger" />
    </template>

    <template #title>
      <div class="flex items-center gap-3">
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white text-xs font-bold"
          :style="{ backgroundColor: operator.operator_color }"
        >
          {{ operator.operator_code }}
        </div>
        <div>
          <p class="text-base font-bold font-merriweathersans">
            {{ operator.operator_name }} - Repartition par Pays
          </p>
          <p class="text-xs text-muted-foreground font-normal">
            Volume de collecte et transfert par pays pour cet operateur
          </p>
        </div>
      </div>
    </template>

    <template #content>
      <div class="space-y-5 pt-2">
        <!-- Summary cards -->
        <section class="grid grid-cols-2 gap-3">
          <article class="rounded-xl border border-primary-50/20 bg-primary-50/10 p-3">
            <div class="flex items-center gap-1 mb-0.5">
              <ArrowDownLeftIcon class="w-3 h-3 text-primary-50" />
              <p class="text-xs text-muted-foreground">Total Collecte</p>
            </div>
            <p class="text-base font-semibold text-foreground">
              {{ formatAmount(operator.total_collect) }} XOF
            </p>
          </article>
          <article class="rounded-xl border border-primary-50/20 bg-primary-50/10 p-3">
            <div class="flex items-center gap-1 mb-0.5">
              <ArrowUpRightIcon class="w-3 h-3 text-primary-50" />
              <p class="text-xs text-muted-foreground">Total Transfert</p>
            </div>
            <p class="text-base font-semibold text-foreground">
              {{ formatAmount(operator.total_transfer) }} XOF
            </p>
          </article>
        </section>

        <!-- Country breakdown -->
        <section>
          <div class="flex items-center gap-2 mb-3">
            <Globe class="w-4 h-4 text-muted-foreground" />
            <p class="text-sm font-medium text-foreground">Repartition par Pays</p>
          </div>

          <div class="space-y-3">
            <div
              v-for="country in operator.country_breakdown"
              :key="country.country_code"
              class="rounded-xl border border-border bg-secondary/50 p-4 space-y-3"
            >
              <!-- Country header -->
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <img
                    :src="`https://flagcdn.com/w20/${country.country_code.toLowerCase()}.png`"
                    :alt="country.country_name"
                    class="shadow-sm shrink-0"
                  />
                  <div>
                    <p class="text-sm font-semibold text-foreground">{{ country.country_name }}</p>
                    <p class="text-xs text-muted-foreground">
                      {{ country.percentage }}% du volume total
                    </p>
                  </div>
                </div>
                <span class="text-xs text-muted-foreground border border-border rounded-full px-2.5 py-1">
                  {{ country.transaction_count.toLocaleString('fr-FR') }} tx
                </span>
              </div>

              <!-- Collect / Transfer -->
              <div class="grid grid-cols-2 gap-3 pt-1 border-t border-neutral-100">
                <div class="flex items-center gap-1.5 bg-primary-50/5 p-2 rounded-md">
                  <ArrowDownLeftIcon class="w-4 h-4 text-primary-50 shrink-0" />
                  <span class="text-xs text-muted-foreground">Collecte</span>
                  <span class="text-sm font-semibold text-foreground">{{ formatAmount(country.collect_amount) }} XOF</span>
                </div>
                <div class="flex items-center gap-1.5 bg-primary-50/5 p-2 rounded-md">
                  <ArrowUpRightIcon class="w-4 h-4 text-primary-50 shrink-0" />
                  <span class="text-xs text-muted-foreground">Transfert</span>
                  <span class="text-sm font-semibold text-foreground">{{ formatAmount(country.transfer_amount) }} XOF</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowDownLeftIcon, ArrowUpRightIcon, Globe } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import type { RepartitionUemoaOperatorSummary } from '../services/repartition-uemoa-type'

defineProps<{
  operator: RepartitionUemoaOperatorSummary
}>()

const open = ref(false)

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
