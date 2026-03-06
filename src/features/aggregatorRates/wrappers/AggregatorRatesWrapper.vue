<template>
  <div>
    <AggregatorRatesUemoaView v-if="isUEMOA" />
  </div>
</template>

<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isUEMOA } = storeToRefs(useScopeStore())

const AggregatorRatesUemoaView = defineAsyncComponent(
  () => import('../views/uemoa/AggregatorRatesUemoaView.vue'),
)
</script>
