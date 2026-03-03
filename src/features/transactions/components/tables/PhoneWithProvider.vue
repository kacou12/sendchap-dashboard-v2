<template>
  <div class="flex flex-col gap-1 min-w-[180px]">
    <div class="flex items-center gap-1.5 text-sm text-gray-700">
      <img
        :src="flagUrl"
        class="w-5 h-3.5 inline-block"
        alt=""
        @error="(e) => ((e.target as HTMLImageElement).style.display = 'none')"
      />
      <span>{{ phone }}</span>
    </div>
    <span
      v-if="providerName && providerStyle"
      class="text-xs px-2 py-0.5 rounded-md font-medium w-fit"
      :style="{ backgroundColor: providerStyle.bg, color: providerStyle.text }"
    >
      {{ providerName }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const PROVIDER_STYLES: Record<string, { bg: string; text: string }> = {
  'Orange Money': { bg: '#FFF3E0', text: '#E65100' },
  Wave: { bg: '#EFF6FF', text: '#1D4ED8' },
  'MTN MoMo': { bg: '#FEFCE8', text: '#92400E' },
  'Airtel Money': { bg: '#FFF0F0', text: '#B91C1C' },
  Interac: { bg: '#F3F4F6', text: '#374151' },
}

const props = defineProps<{
  phone: string
  flagUrl: string
  providerName?: string
}>()

const providerStyle = computed(() =>
  props.providerName
    ? (PROVIDER_STYLES[props.providerName] ?? { bg: '#F3F4F6', text: '#374151' })
    : null,
)
</script>
