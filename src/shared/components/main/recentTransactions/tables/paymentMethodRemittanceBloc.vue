<template>
  <div class="flex items-center gap-2">
    <!-- Icône du moyen de paiement -->
    <img
      class="w-[32px] h-[10px] rounded-sm bg-contain b"
      :src="paymentMethodIcon"
      :alt="paymentMethodType"
    />

    <!-- Derniers 4 chiffres de la carte -->
    <span v-if="lastFourDigits" class="text-sm text-neutral-20"> •••• {{ lastFourDigits }} </span>

    <CommonClipBoard
      :data-to-copy="transaction.payment_transaction_id ?? 'erreur back-end'"
    ></CommonClipBoard>
  </div>
</template>

<script setup lang="ts">
import CommonClipBoard from '@/shared/components/common/commonClipBoard.vue'
import { useScopeStore } from '@/composables/useScope'
import { formatPhoneNumber } from '@/shared/lib/utils'
import type { GiftCardTransactionResponse } from '@/services/giftcard/giftcard-type'
import type { TransactionResponse } from '@/services/transactions/transaction-type'
import { storeToRefs } from 'pinia'
import { computed, type PropType } from 'vue'

// const { isEurope } = storeToRefs(useScopeStore())

const { transaction } = defineProps({
  transaction: {
    type: Object as PropType<TransactionResponse | GiftCardTransactionResponse>,
    required: true,
  },
})

// Extraire les 4 derniers chiffres de la carte
const lastFourDigits = computed(() => {
  // Adapter selon la structure de votre objet transaction
  //   const cardNumber = transaction.card_number || transaction.payment_card_number
  //   return cardNumber ? cardNumber.slice(-4) : null
  return '1234'
})

// Déterminer le type de carte (Visa, Mastercard, etc.)
const paymentMethodType = computed(() => {
  //   const cardType = transaction.card_type || transaction.payment_method_type
  //   return cardType?.toLowerCase() || 'unknown'
  return 'visa'
})

// Icône du moyen de paiement
const paymentMethodIcon = computed(() => {
  const type = paymentMethodType.value

  // URLs des logos des cartes bancaires
  const icons = {
    visa: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/330px-Visa_Inc._logo.svg.png',
    mastercard: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
    'american express':
      'https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg',
    amex: 'https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg',
  }

  // Si Europe, utiliser Crédit Agricole
  //   if (isEurope.value) {
  //     return 'https://upload.wikimedia.org/wikipedia/fr/thumb/a/a6/Cr%C3%A9dit_Agricole.svg/960px-Cr%C3%A9dit_Agricole.svg.png'
  //   }

  // Sinon, utiliser l'icône correspondant au type de carte
  //   return icons[type] || transaction.payer_provider?.image_url || 'https://placehold.co/50x50'

  return icons.visa
})
</script>

<style scoped></style>
