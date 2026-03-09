<template>
  <div class="flex items-center gap-3 min-w-70">
    <!-- Filename + trigger mode + date -->
    <div class="flex flex-col gap-0.5 flex-1 min-w-0">
      <div class="flex items-center gap-2 flex-wrap">
        <span class="text-sm font-medium text-gray-900 truncate max-w-[200px]">
          {{ filename }}
        </span>
        <span
          class="inline-flex items-center text-xs px-2 py-0.5 rounded-full font-medium border shrink-0"
          :style="{
            backgroundColor: triggerStyle.bg,
            color: triggerStyle.text,
            borderColor: triggerStyle.border,
          }"
        >
          {{ triggerMode }}
        </span>
      </div>
      <span class="text-xs text-gray-400">{{ formattedDate }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ExportType, ExportTriggerMode } from '../../services/export-type'

const props = defineProps<{
  filename: string
  triggerMode: ExportTriggerMode
  type: ExportType
  createdAt: string
}>()

const TRIGGER_STYLES: Record<ExportTriggerMode, { bg: string; text: string; border: string }> = {
  Auto: { bg: '#EEF2FF', text: '#4F46E5', border: '#C7D2FE' },
  Manuel: { bg: '#FEF3C7', text: '#D97706', border: '#FDE68A' },
}

const TYPE_STYLES: Record<ExportType, { bg: string; text: string; border: string }> = {
  Collecte: { bg: '#E9F9F3', text: '#00bc7d', border: '#D1EEE4' },
  Transfert: { bg: '#EEF2FF', text: '#4F46E5', border: '#C7D2FE' },
}

const triggerStyle = computed(() => TRIGGER_STYLES[props.triggerMode])
const typeStyle = computed(
  () => TYPE_STYLES[props.type] ?? { bg: '#F3F4F6', text: '#374151', border: '#E5E7EB' },
)

const formattedDate = computed(() => {
  const d = new Date(props.createdAt)
  const day = String(d.getDate()).padStart(2, '0')
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const y = d.getFullYear()
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${day}/${mo}/${y} ${hh}:${mm}`
})
</script>
