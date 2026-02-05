<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { computed, defineAsyncComponent, type Component } from 'vue'

const { scope, isEurope } = storeToRefs(useScopeStore())

/**
 * Lazy load uniquement le composant nécessaire selon le scope
 * Pour l'instant, on garde le même dashboard, mais vous pouvez créer
 * DashboardCountry.vue et DashboardEurope.vue plus tard
 */
const DashboardComponent = computed<Component>(() => {
  // Pour l'instant on garde le même composant
  // Plus tard vous pourrez faire:
  if (isEurope.value) {
    return defineAsyncComponent(() => import('../views/DashboardRemittanceView.vue'))
  }
  return defineAsyncComponent(() => import('../views/DashboardView.vue'))
})
</script>

<template>
  <div class="dashboard-wrapper">
    <Suspense>
      <template #default>
        <component :is="DashboardComponent" />
      </template>

      <template #fallback>
        <div class="loading">
          <p>Chargement du dashboard...</p>
        </div>
      </template>
    </Suspense>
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
