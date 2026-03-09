<template>
  <span
    class="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap border"
    :style="{ backgroundColor: style.bg, color: style.text, borderColor: style.border }"
  >
    <CircleCheck v-if="status === 'completed'" class="w-3.5 h-3.5" />
    <img v-else-if="status === 'processing'" src="@/assets/reload.gif" class="w-3.5 h-3.5" alt="" />
    <CircleX v-else class="w-3.5 h-3.5" />
    <span>{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CircleCheck, CircleX } from 'lucide-vue-next'

const STATUS_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  completed: { bg: '#E9F9F3', text: '#00bc7d', border: '#D1EEE4' },
  processing: { bg: '#E1F5FE', text: '#0288D1', border: '#B3E5FC' },
  failed: { bg: '#FFCDD2', text: '#D32F2F', border: '#FF9E80' },
}

const props = defineProps<{
  status: string
  label: string
}>()

const style = computed(
  () => STATUS_STYLES[props.status] ?? { bg: '#F3F4F6', text: '#374151', border: '#E5E7EB' },
)
</script>
