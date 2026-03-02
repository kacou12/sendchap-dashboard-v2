<template>
  <div class="text-sm space-y-4 pb-5">
    <!-- Header: titre + statut + référence -->
    <div class="pt-5 space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-semibold text-neutral-10">Details du transfert</h2>
        <StatusBadge :status="transaction.status" :label="statusLabel" />
      </div>
      <div class="flex items-center gap-2 text-neutral-30">
        <span class="font-mono text-xs"># {{ transaction.id }}</span>
        <CommonClipBoard :data-to-copy="transaction.id" />
      </div>
    </div>

    <!-- Carte Expéditeur / Destinataire -->
    <section class="bg-violet-50 rounded-xl p-4">
      <div class="flex items-start justify-between gap-2">
        <!-- Expéditeur -->
        <div class="space-y-1.5 flex-1 min-w-0">
          <p class="text-xs text-neutral-30">Expéditeur</p>
          <p class="font-semibold text-neutral-10 text-sm leading-tight truncate">
            {{ transaction.payer_name }}
          </p>
          <p class="text-neutral-30 text-xs">{{ transaction.payer_phone }}</p>
          <span
            class="inline-flex items-center gap-1 text-xs bg-white border border-violet-100 rounded-full px-2.5 py-0.5 font-medium"
          >
            {{ transaction.payer_provider?.name ?? '—' }}
          </span>
        </div>

        <article class="space-y-1 flex flex-col items-center">
          <ArrowRight :size="30" class="text-primary-50" />
          <!-- Flèche + Drapeaux -->
          <div class="flex flex-col items-center justify-center gap-1 shrink-0 -orange-200">
            <div class="flex items-center gap-1.5">
              <FlagComponent :country="payerIso" />
              <ArrowRight class="w-4 h-4 text-neutral-40" />
              <FlagComponent :country="beneficiaryIso" />
            </div>
          </div>
        </article>

        <!-- Destinataire -->
        <div class="space-y-1.5 flex-1 min-w-0 text-right">
          <p class="text-xs text-neutral-30">Destinataire</p>
          <p class="font-semibold text-neutral-10 text-sm leading-tight truncate">
            {{ transaction.beneficiary_name }}
          </p>
          <p class="text-neutral-30 text-xs">{{ transaction.beneficiary_phone }}</p>
          <div class="flex justify-end">
            <span
              class="inline-flex items-center gap-1 text-xs bg-white border border-violet-100 rounded-full px-2.5 py-0.5 font-medium"
            >
              {{ transaction.beneficiary_provider?.name ?? '—' }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Montant envoyé + Frais de transfert -->
    <section class="grid grid-cols-2 gap-3">
      <div class="bg-violet-50 border border-violet-100 rounded-xl p-4 space-y-1">
        <p class="text-xs text-violet-600 font-medium">Montant envoyé</p>
        <p class="text-lg font-bold text-neutral-10">
          {{ formatPrice(transaction.amount, transaction.currency) }}
        </p>
      </div>
      <div class="bg-orange-50 border border-orange-100 rounded-xl p-4 space-y-1">
        <p class="text-xs text-orange-600 font-medium">Frais de transfert</p>
        <p class="text-lg font-bold text-neutral-10">
          {{ formatPrice(transaction.fees, transaction.currency) }}
        </p>
        <p class="text-xs text-neutral-30">({{ feesPercent }}%)</p>
      </div>
    </section>

    <!-- Corridor + Date -->
    <section class="grid grid-cols-2 gap-3">
      <div class="border border-neutral-200 rounded-xl p-4 space-y-1.5">
        <p class="text-xs text-neutral-30">Corridor</p>
        <div class="flex items-start gap-1.5">
          <MapPin class="w-3.5 h-3.5 text-neutral-40 shrink-0 mt-0.5" />
          <p class="text-xs font-medium text-neutral-10">{{ corridor }}</p>
        </div>
      </div>
      <div class="border border-neutral-200 rounded-xl p-4 space-y-1.5">
        <p class="text-xs text-neutral-30">Date</p>
        <div class="flex items-start gap-1.5">
          <CalendarDays class="w-3.5 h-3.5 text-neutral-40 shrink-0 mt-0.5" />
          <p class="text-xs font-medium text-neutral-10">{{ simpleDate }}</p>
        </div>
      </div>
    </section>

    <!-- Séparateur -->
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import type { PropType } from 'vue'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-vue-next'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import type { TransactionResponse } from '@/features/transactions/services/transaction-type'
import { TransactionStatusEnum } from '@/features/transactions/services/transaction-type'
import CommonClipBoard from '@/shared/components/common/commonClipBoard.vue'
import FlagComponent from '@/shared/components/common/FlagComponent.vue'
import StatusBadge from '@/features/transactions/components/tables/StatusBadge.vue'
import {
  flattenObject,
  formatPrice,
  formatRelativeDate,
  parsedFailedReason,
} from '@/shared/helpers/common.helpers'

const { isSuperAdmin } = storeToRefs(useAuthStore())

const props = defineProps({
  transaction: {
    type: Object as PropType<TransactionResponse>,
    required: true,
  },
})

const payerIso = computed(
  () => props.transaction.payer_provider?.country.iso_code.toLowerCase() ?? '',
)

const beneficiaryIso = computed(
  () => props.transaction.beneficiary_provider?.country.iso_code.toLowerCase() ?? '',
)

const statusLabel = computed(() => {
  const entry = Object.values(TransactionStatusEnum).find(
    (e) => e.value === props.transaction.status,
  )
  return entry?.name ?? props.transaction.status
})

const feesPercent = computed(() => {
  if (!props.transaction.amount) return '0.00'
  return ((props.transaction.fees / props.transaction.amount) * 100).toFixed(2)
})

const corridor = computed(() => {
  const payer = props.transaction.payer_provider?.country.name ?? ''
  const beneficiary = props.transaction.beneficiary_provider?.country.name ?? ''
  return payer && beneficiary ? `${payer} vers ${beneficiary}` : '—'
})

const simpleDate = computed(() =>
  new Date(props.transaction.created_at).toISOString().slice(0, 16).replace('T', ' '),
)
</script>
