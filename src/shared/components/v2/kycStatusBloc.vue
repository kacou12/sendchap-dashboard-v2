<template>
  <div class="flex justify-center">
    <!-- background-color':${getKycStatusData} -->
    <span
      :style="{
        backgroundColor: getKycStatusData()!.color,
        color: getKycStatusData()!.textColor,
      }"
      class="text-xs text-center font-medium px-4 py-[1px] rounded-xl flex items-center justify-center w-fit"
    >
      <slot name="icon"></slot>
      {{ getKycStatusData()!.name }}</span
    >
  </div>
</template>

<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import type { PropType } from 'vue'

const KYCStatusEnum = Object.freeze({
  PENDING: { value: 'Pending', name: 'En attente', color: '#FFF9C4', textColor: '#F57F17' },
  PROCESSING: { value: 'in_progress', name: 'En cours', color: '#E1F5FE', textColor: '#0288D1' },
  SUCCESS: { value: 'verified', name: 'Verifié', color: '#C8E6C9', textColor: '#388E3C' },
  FAILED: { value: 'Failed', name: 'Suspendu', color: '#FFCDD2', textColor: '#D32F2F' },
})

const getKycStatusData: () =>
  | { value: string; name: string; color: string; textColor: string }
  | undefined = () => {
  for (const [key, value] of Object.entries(KYCStatusEnum)) {
    let testKey = key
    let testValue = value
    if (status.toLowerCase() === value.value.toLowerCase()) {
      return value
    }
  }
}

const { status } = defineProps({
  status: {
    type: String as PropType<'verified' | 'in_progress' | 'pending'>,
    required: true,
  },
})
</script>

<style scoped></style>
