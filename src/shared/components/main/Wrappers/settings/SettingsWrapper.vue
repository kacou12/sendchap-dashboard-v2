<script setup lang="ts">
import { useScopeStore } from '@/composables/useScope'
import { storeToRefs } from 'pinia'
import { computed, defineAsyncComponent, type Component } from 'vue'

const { isEurope } = storeToRefs(useScopeStore())

/**
 * Lazy load uniquement le composant nécessaire selon le scope
 * Affiche SettingsRemittanceView pour l'Europe, SettingsView sinon
 */
const SettingsComponent = computed<Component>(() => {
  if (isEurope.value) {
    return defineAsyncComponent(() => import('@/views/Settings/SettingsRemittanceView.vue'))
  }
  return defineAsyncComponent(() => import('@/views/Settings/SettingsView.vue'))
})
</script>

<template>
  <div class="settings-wrapper">
    <Suspense>
      <template #default>
        <component :is="SettingsComponent" />
      </template>

      <template #fallback>
        <div class="loading">
          <p>Chargement des settings...</p>
        </div>
      </template>
    </Suspense>
  </div>
</template>

<style scoped>
.settings-wrapper {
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
