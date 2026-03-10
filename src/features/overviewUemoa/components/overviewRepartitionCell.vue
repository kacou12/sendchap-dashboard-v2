<template>
  <div class="flex items-center bg-primary-50/5 gap-1.5 p-2 rounded-md">
    <span class="shrink-0" :class="type === 'collect' ? 'text-[#0288D1]' : 'text-[#00bc7d]'">
      <ArrowDownLeftIcon
        class="w-4 h-4 text-primary-50"
        v-if="type === 'collect'"
      ></ArrowDownLeftIcon>
      <ArrowUpRightIcon class="w-4 h-4 text-primary-50" v-else></ArrowUpRightIcon>
    </span>
    <span>{{ type }}</span>
    <span class="text-sm font-semibold text-foreground">{{
      // formatXofAmount(amount, currency ?? 'XOF')
      formattedAmount
    }}</span>
    <span class="text-[10px] text-muted-foreground">XOF</span>
  </div>
</template>

<script setup lang="ts">
import { ArrowDownLeftIcon, ArrowUpRightIcon } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps<{
  amount: number
  type: 'collect' | 'transfer'
  currency?: string
}>()

function formatXofAmount(amount: number, currency: string): string {
  if (amount >= 1_000_000_000) {
    const val = amount / 1_000_000_000
    return `${val.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Mrd `
  }
  if (amount >= 1_000_000) {
    const val = Math.round(amount / 1_000_000)
    return `${val} M `
  }
  return `${new Intl.NumberFormat('fr-FR').format(amount)}`
}

const formattedAmount = computed(() => formatXofAmount(props.amount, props.currency ?? 'XOF'))
</script>
