<template>
  <div class="flex justify-center">
    <!-- background-color':${getKycStatusData} -->
    <span
      :style="{
        backgroundColor: getUserStatusData()!.color,
        color: getUserStatusData()!.textColor,
        borderColor: getUserStatusData()!.border,
        borderWidth: '1px',
      }"
      class="text-xs text-center font-normal px-4 py-[1px] rounded-xl flex items-center justify-center w-fit"
    >
      <slot name="icon"></slot>
      <!-- <ChevronRight class="w-4 h-4 mr-1" /> -->
      {{ getUserStatusData()!.name }}</span
    >
  </div>
</template>

<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import type { PropType } from 'vue'

const UserStatusEnum = Object.freeze({
  ENABLED: {
    value: 'Enabled',
    name: 'Actif',
    color: '#E9F9F3',
    textColor: '#00bc7d',
    border: '#D1EEE4',
  },
  DISABLED: {
    value: 'Disabled',
    name: 'Suspendu',
    color: '#FEF1E8',
    textColor: '#ff6900',
    border: '#FCDFCD',
  },
})

const getUserStatusData: () =>
  | { value: string; name: string; color: string; textColor: string; border: string }
  | undefined = () => {
  for (const [key, value] of Object.entries(UserStatusEnum)) {
    let testKey = key
    let testValue = value
    if (status.toLowerCase() === value.value.toLowerCase()) {
      return value
    }
  }
}

const { status } = defineProps({
  status: {
    type: String as PropType<'Disabled' | 'Enabled'>,
    required: true,
  },
})
</script>

<style scoped></style>
