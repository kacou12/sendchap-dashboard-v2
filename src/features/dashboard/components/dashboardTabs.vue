<template>
  <CommonTabs :tabs="tabs" v-model:activeTab="currentTab" class="w-full" />
</template>

<script setup lang="ts">
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import type { Tab } from '@/core/interfaces/global.interface'

const currentTab = defineModel<string>({ default: '0' })

const tabs: Tab[] = [
  { id: '0', label: "Aujourd'hui" },
  { id: '1', label: 'Hier' },
  { id: '7', label: '7 jours' },
  { id: '30', label: '30 jours' },
]
</script>
