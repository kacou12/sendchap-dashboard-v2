<template>
  <span
    class="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap border"
    :style="{ backgroundColor: style.color, color: style.textColor, borderColor: style.border }"
  >
    <Clock3 v-if="status === 'pending'" class="w-3.5 h-3.5" />
    <Eye v-else-if="status === 'in_review'" class="w-3.5 h-3.5" />
    <CircleCheck v-else-if="status === 'approved'" class="w-3.5 h-3.5" />
    <CircleX v-else class="w-3.5 h-3.5" />
    <span>{{ style.label }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Clock3, Eye, CircleCheck, CircleX } from 'lucide-vue-next'
import { KYC_STATUS_CONFIG, type KycStatus } from '../../services/conformity-type'

const props = defineProps<{ status: KycStatus }>()

const style = computed(() => KYC_STATUS_CONFIG[props.status])
</script>
