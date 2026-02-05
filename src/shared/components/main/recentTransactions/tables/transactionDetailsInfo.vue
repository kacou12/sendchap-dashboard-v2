<template>
  <div class="text-sm px-6 space-y-5 pb-5 border-b-[1px] border-neutral-200">
    <!-- Sender Information Section -->
    <section class="sender-informations space-y-3">
      <h2 class="text-[16px] font-semibold text-neutral-10">Informations expéditeur</h2>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Nom de l'expéditeur</p>
        <p class="flex-1 text-neutral-10 font-medium">{{ transaction.payer_name }}</p>
      </div>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Montant prélevé</p>
        <p class="flex-1 text-neutral-10 font-medium">
          {{ formatPrice(transaction.fees + transaction.amount, transaction.currency) }}
          ({{ transaction.payer_provider?.name }})
        </p>
      </div>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Frais</p>
        <p class="flex-1 text-neutral-10 font-medium">
          {{ formatPrice(transaction.fees, transaction.currency) }}
        </p>
      </div>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Statut de prélèvement</p>
        <p class="flex-1 text-neutral-10 font-medium">{{ transaction.payment_status }}</p>
      </div>
      <div class="flex items-center">
        <div class="">
          <p class="flex-1 text-neutral-20">Pays d'expédition</p>
        </div>
        <div class="bg-purple-400 ml-20">
          <img
            width="16"
            height="16"
            :src="`https://flagcdn.com/w20/${transaction.payer_provider?.country.iso_code.toLowerCase()}.png`"
            alt=""
          />
        </div>
      </div>
    </section>

    <!-- Beneficiary Information Section -->
    <section class="beneficiary-informations space-y-3">
      <h2 class="text-[16px] font-semibold text-neutral-10">Informations destinataire</h2>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Nom du destinataire</p>
        <p class="flex-1 text-neutral-10 font-medium">{{ transaction.beneficiary_name }}</p>
      </div>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Numéro du destinataire</p>
        <p class="flex-1 text-neutral-10 font-medium">
          {{ transaction.beneficiary_phone }} ({{ transaction.beneficiary_provider?.name }})
        </p>
      </div>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Montant recu</p>
        <p class="flex-1 text-neutral-10 font-medium">
          {{ formatPrice(transaction.amount, transaction.currency) }}
          ({{ transaction.payer_provider?.name }})
        </p>
      </div>

      <div class="flex items-center">
        <div class="">
          <p class="flex-1 text-neutral-20">Pays destinataire</p>
        </div>
        <div class="bg-purple-400 ml-20">
          <img
            width="16"
            height="16"
            :src="`https://flagcdn.com/w20/${transaction.beneficiary_provider?.country.iso_code.toLowerCase()}.png`"
            alt=""
          />
        </div>
      </div>
    </section>

    <!-- Transaction History Section -->
    <section class="historique space-y-3">
      <h2 class="text-[16px] font-semibold text-neutral-10">Historique de la transaction</h2>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Date</p>
        <p class="flex-1 text-neutral-10 font-medium">
          {{ formatRelativeDate(new Date(transaction.created_at)) }}
        </p>
      </div>
      <div class="flex" v-if="isSuperAdmin">
        <p class="flex-1 text-neutral-20">Date de dernière modification</p>
        <p class="flex-1 text-neutral-10 font-medium">
          {{ formatRelativeDate(new Date(transaction.updated_at)) }}
        </p>
      </div>
      <div class="flex">
        <p class="flex-1 text-neutral-20">Statut final</p>
        <p class="flex-1 text-neutral-10 font-medium">{{ transaction.status }}</p>
      </div>
      <div class="flex flex-col" v-if="transaction.failed_reason">
        <p class="flex-1 text-neutral-20">Raison de l'échec</p>
        <div
          :class="{ 'overflow-y-scroll': transaction.failed_reason }"
          class="max-h-36 max-w-96 p-2"
        >
          <p class="text-neutral-10 font-medium text-wrap">{{ transaction.failed_reason }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { formatPrice, formatRelativeDate } from '@/shared/lib/utils'
import type { TransactionResponse } from '@/services/transactions/transaction-type'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { storeToRefs } from 'pinia'
import type { PropType } from 'vue'

const { isSuperAdmin } = storeToRefs(useAuthStore())

defineProps({
  transaction: {
    type: Object as PropType<TransactionResponse>,
    required: true,
  },
})
</script>

<style scoped></style>
