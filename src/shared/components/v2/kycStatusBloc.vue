<template>
  <div class="flex justify-center">
    <!-- background-color':${getKycStatusData} -->
    <span
      :style="{
        backgroundColor: getKycStatusData()!.color,
        color: getKycStatusData()!.textColor,
        borderColor: getKycStatusData()!.border,
        borderWidth: '1px',
      }"
      class="text-xs text-center px-4 py-[1px] rounded-xl flex items-center justify-center w-fit"
    >
      <slot name="icon"></slot>
      {{ getKycStatusData()!.name }}</span
    >
  </div>
</template>

<script setup lang="ts">
import { get } from '@vueuse/core'
import { ChevronRight } from 'lucide-vue-next'
import type { PropType } from 'vue'

const KYCStatusEnum = Object.freeze({
  PENDING: {
    value: 'Pending',
    name: 'En attente',
    color: '#FEF1E8',
    textColor: '#ff6900',
    border: '#FCDFCD',
  },
  PROCESSING: {
    value: 'in_progress',
    name: 'En cours',
    color: '#E1F5FE',
    textColor: '#0288D1',
    border: '#B3E5FC',
  },
  SUCCESS: {
    value: 'verified',
    name: 'Verifié',
    color: '#E9F9F3',
    textColor: '#00bc7d',
    border: '#D1EEE4',
  },
  FAILED: {
    value: 'Failed',
    name: 'Suspendu',
    color: '#FFCDD2',
    textColor: '#D32F2F',
    border: '#FF9E80',
  },
})

const getKycStatusData: () =>
  | { value: string; name: string; color: string; textColor: string; border: string }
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
