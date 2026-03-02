<template>
  <span
    class="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap border"
    :style="{ backgroundColor: style.bg, color: style.text, borderColor: style.border }"
  >
    <!-- Successful -->
    <CircleCheck v-if="status === 'Successful'" class="w-3.5 h-3.5" />

    <!-- Processing -->
    <img
      v-else-if="status === 'Processing'"
      src="@/assets/reload.gif"
      class="w-3.5 h-3.5"
      alt=""
    />

    <!-- Pending -->
    <Clock v-else-if="status === 'Pending'" class="w-3.5 h-3.5" />

    <!-- Failed -->
    <CircleX v-else class="w-3.5 h-3.5" />

    <span>{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CircleCheck, CircleX, Clock } from 'lucide-vue-next'

const STATUS_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  Successful: { bg: '#E9F9F3', text: '#00bc7d', border: '#D1EEE4' },
  Pending: { bg: '#FEF1E8', text: '#ff6900', border: '#FCDFCD' },
  Processing: { bg: '#E1F5FE', text: '#0288D1', border: '#B3E5FC' },
  Failed: { bg: '#FFCDD2', text: '#D32F2F', border: '#FF9E80' },
}

const props = defineProps<{
  status: string
  label: string
}>()

const style = computed(
  () => STATUS_STYLES[props.status] ?? { bg: '#F3F4F6', text: '#374151', border: '#E5E7EB' },
)
</script>
