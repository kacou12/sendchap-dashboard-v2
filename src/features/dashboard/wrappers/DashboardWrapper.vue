<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isEurope } = storeToRefs(useScopeStore())

const DashboardView = defineAsyncComponent(() => import('../views/DashboardView.vue'))
const DashboardRemittanceView = defineAsyncComponent(
  () => import('../views/DashboardRemittanceView.vue'),
)
</script>

<template>
  <div class="dashboard-wrapper">
    <DashboardRemittanceView v-if="isEurope" />
    <DashboardView v-else />
  </div>
</template>

<style scoped>
.dashboard-wrapper {
  width: 100%;
  min-height: 100vh;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}
</style>
