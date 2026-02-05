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
import type { PropType } from 'vue'

const getTransactionStatusData: () =>
  | { value: string; name: string; color: string; textColor: string }
  | undefined = () => {
  for (const [key, value] of Object.entries(TransactionStatusEnum)) {
    let testKey = key
    let testValue = value
    if (status.toLowerCase() === value.value.toLowerCase()) {
      return value
    }
  }
}

const { status } = defineProps({
  status: {
    type: String as PropType<'Pending' | 'Processing' | 'Successful' | 'Failed'>,
    required: true,
  },
})
</script>

<style scoped></style>
