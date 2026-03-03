<template>
  <div class="h-[calc(100vh-325px)] overflow-y-auto">
    <section v-if="attempts.length > 0" class="space-y-3 py-3">
      <div
        v-for="(attempt, index) in sortedAttempts"
        :key="attempt.id"
        class="rounded-lg border border-neutral-200 p-4 space-y-3"
      >
        <!-- Header: index + status + date -->
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-neutral-30">#{{ index + 1 }}</span>
            <span
              :class="statusClass(attempt.status)"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium"
            >
              <span class="w-2 h-2 rounded-full" :class="statusDotClass(attempt.status)"></span>
              {{ statusLabel(attempt.status) }}
            </span>
          </div>
          <span class="text-xs text-neutral-30">{{
            formatRelativeDate(new Date(attempt.created_at))
          }}</span>
        </div>

        <!-- Info grid -->
        <div class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div>
            <p class="text-neutral-30 text-xs">Téléphone</p>
            <p class="font-medium text-neutral-10">{{ attempt.phone_number }}</p>
          </div>
          <div>
            <p class="text-neutral-30 text-xs">Issuer</p>
            <p class="font-medium text-neutral-10">{{ attempt.issuer_name }}</p>
          </div>
          <div>
            <p class="text-neutral-30 text-xs">Montant</p>
            <p class="font-medium text-neutral-10">
              <!-- {{ formatPrice(attempt.amount, attempt.currency) }} -->
              {{ formatPrice(attempt.amount, 'XOF') }}
            </p>
          </div>
          <div>
            <p class="text-neutral-30 text-xs">Pays</p>
            <p class="font-medium text-neutral-10 flex items-center gap-1.5">
              <img
                :src="`https://flagcdn.com/16x12/${attempt.country_iso_code.toLowerCase()}.png`"
                alt=""
              />
              {{ attempt.country_iso_code }}
            </p>
          </div>
          <div v-if="attempt.provider">
            <p class="text-neutral-30 text-xs">Operateur</p>
            <p class="font-medium text-neutral-10 flex items-center gap-1.5">
              <img
                :src="attempt.provider.image_url"
                :alt="attempt.provider.name"
                class="w-4 h-4 rounded-full object-cover"
              />
              {{ attempt.provider.name }}
            </p>
          </div>
          <div v-if="attempt.provider_transaction_id" class="col-span-2">
            <p class="text-neutral-30 text-xs">Provider Transaction ID</p>
            <div class="flex items-center gap-1.5">
              <p class="font-medium text-neutral-10 truncate text-xs">
                {{ attempt.provider_transaction_id }}
              </p>
              <CommonClipBoard :data-to-copy="attempt.provider_transaction_id" />
            </div>
          </div>
        </div>

        <!-- Failed reason -->
        <div v-if="attempt.failed_reason" class="rounded-md bg-red-50 px-3 py-2">
          <div class="flex items-start justify-between gap-2">
            <CommonAccordion title="Raison de l'echec" class="flex-1">
              <template v-if="parsedFailedReason(attempt.failed_reason)">
                <div class="space-y-1">
                  <div
                    v-for="(entry, i) in flattenObject(parsedFailedReason(attempt.failed_reason)!)"
                    :key="i"
                    class="flex gap-2 text-xs"
                  >
                    <span class="text-red-400 font-medium whitespace-nowrap">{{ entry.key }}:</span>
                    <span class="text-red-700 break-all">{{ entry.value }}</span>
                  </div>
                </div>
              </template>
              <p v-else class="text-xs text-red-700">{{ attempt.failed_reason }}</p>
            </CommonAccordion>
            <CommonClipBoard :data-to-copy="attempt.failed_reason" />
          </div>
        </div>

        <!-- Created by -->
        <div class="flex items-center justify-between text-xs text-neutral-30">
          <span>Par {{ attempt.created_by.firstname }} {{ attempt.created_by.lastname }}</span>
          <span>{{ attempt.operation }}</span>
        </div>

        <!-- Action buttons: payout + pending/processing -->
        <!-- <div
          v-if="
            attempt.id === latestPayoutAttempt?.id &&
            !transaction.status.toLowerCase().includes('succ') &&
            (attempt.status === 'Pending' ||
              attempt.status === 'Processing' ||
              attempt.status === 'Failed')
          "
          class="flex items-center justify-end gap-2 pt-2 border-t border-neutral-100"
        >
          <ConfirmModal
            :confirm-handler="() => onValidateAttempt(attempt.id)"
            confirm-text="Voulez-vous valider cette tentative ?"
          >
            <button
              class="text-xs px-3 py-1.5 rounded-md border border-green-300 text-green-700 bg-green-50 hover:bg-green-100 font-medium transition-colors"
            >
              Valider
            </button>
          </ConfirmModal>
          <ConfirmModal
            v-if="attempt.status != 'Failed'"
            :confirm-handler="() => onRejectAttempt(attempt.id)"
            confirm-text="Voulez-vous rejeter cette tentative ?"
          >
            <button
              class="text-xs px-3 py-1.5 rounded-md border border-red-300 text-red-700 bg-red-50 hover:bg-red-100 font-medium transition-colors"
            >
              Rejeter
            </button>
          </ConfirmModal>
        </div> -->
      </div>
    </section>
    <section
      v-else
      class="w-full text-center text-gray-500 h-full flex flex-col items-center justify-center"
    >
      No transaction attempts found.
    </section>
  </div>
</template>

<script setup lang="ts">
import CommonAccordion from '@/shared/components/common/commonAccordion.vue'
import CommonClipBoard from '@/shared/components/common/commonClipBoard.vue'
import ConfirmModal from '@/shared/components/modals/confirmModal.vue'
import type {
  Attempt,
  TransactionResponse,
} from '@/features/transactions/services/transaction-type'
// import { formatPrice, formatRelativeDate } from '@/lib/utils'
// import { flattenObject, parsedFailedReason } from '@/myUtils'
// import type { Attempt, TransactionResponse } from '@/services/transactions/transaction-type'
import { computed, type PropType } from 'vue'
import {
  flattenObject,
  formatPrice,
  formatRelativeDate,
  parsedFailedReason,
} from '@/shared/helpers/common.helpers'

const props = defineProps({
  attempts: {
    type: Array as PropType<Attempt[]>,
    required: true,
  },
  transaction: {
    type: Object as PropType<TransactionResponse>,
    required: true,
  },
  onValidateAttempt: {
    type: Function as PropType<(attemptId: string) => Promise<void>>,
    required: true,
  },
  onRejectAttempt: {
    type: Function as PropType<(attemptId: string) => Promise<void>>,
    required: true,
  },
})

const sortedAttempts = computed(() =>
  [...props.attempts].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  ),
)

const latestPayoutAttempt = computed(() =>
  sortedAttempts.value.find((a) => a.operation === 'payout'),
)

function statusLabel(status: string): string {
  const s = status.toLowerCase()
  if (s.includes('success') || s.includes('succ')) return 'Succès'
  if (s.includes('fail') || s.includes('error')) return 'Échoué'
  if (s.includes('pending')) return 'En attente'
  return status
}

function statusClass(status: string): string {
  const s = status.toLowerCase()
  if (s.includes('success') || s.includes('succ'))
    return 'bg-green-50 text-green-700 border-green-200'
  if (s.includes('fail') || s.includes('error')) return 'bg-red-50 text-red-700 border-red-200'
  if (s.includes('pending')) return 'bg-yellow-50 text-yellow-700 border-yellow-200'
  return 'bg-gray-50 text-gray-700 border-gray-200'
}

function statusDotClass(status: string): string {
  const s = status.toLowerCase()
  if (s.includes('success') || s.includes('succ')) return 'bg-green-500'
  if (s.includes('fail') || s.includes('error')) return 'bg-red-500'
  if (s.includes('pending')) return 'bg-yellow-500'
  return 'bg-gray-500'
}
</script>
