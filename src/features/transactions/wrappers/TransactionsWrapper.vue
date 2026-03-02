<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isEurope, isUEMOA } = storeToRefs(useScopeStore())

const TransactionUemoaView = defineAsyncComponent(
  () => import('../views/uemoa/TransactionUemoaView.vue'),
)
const TransactionEuropeView = defineAsyncComponent(
  () => import('../views/europe/TransactionEuropeView.vue'),
)
</script>

<template>
  <div class="dashboard-wrapper">
    <TransactionEuropeView v-if="isEurope" />
    <TransactionUemoaView v-else-if="isUEMOA" />
  </div>
</template>

<style scoped>
/* .dashboard-wrapper {
  width: 100%;
  min-height: 100vh;
} */

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}
</style>
