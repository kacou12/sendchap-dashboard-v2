<template>
  <div>
    <!-- background-color':${getTransactionStatusData} -->
    <span
      :style="{
        backgroundColor: getTransactionStatusData()!.color,
        color: getTransactionStatusData()!.textColor,
      }"
      class="text-xs text-center font-medium px-2 py-[1px] rounded-2xl"
    >
      {{ getTransactionStatusData()!.name }}</span
    >
  </div>
</template>

<script setup lang="ts">
import { TransactionStatusEnum } from '@/interfaces/datatable.interface'
import type { GiftCardTransactionResponse } from '@/services/giftcard/giftcard-type'
import type { PropType } from 'vue'

const getTransactionStatusData: () =>
  | { value: string; name: string; color: string; textColor: string }
  | undefined = () => {
  for (const [key, value] of Object.entries(TransactionStatusEnum)) {
    let testKey = GiftCardTransaction.status.toLowerCase()
    let testValue = value.value.toLowerCase()
    if (GiftCardTransaction.status.toLowerCase() === value.value.toLowerCase()) {
      return value
    }
  }
}

const { GiftCardTransaction } = defineProps({
  GiftCardTransaction: {
    type: Object as PropType<GiftCardTransactionResponse>,
    required: true,
  },
})
</script>

<style scoped></style>
