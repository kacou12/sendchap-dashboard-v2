<script setup lang="ts">
import { useScopeStore } from '@/composables/useScope'
import { storeToRefs } from 'pinia'
import { computed, defineAsyncComponent, type Component } from 'vue'

const { scope, isEurope } = storeToRefs(useScopeStore())

/**
 * Lazy load uniquement le composant nécessaire selon le scope
 * - Pour l'Europe (remittance) : UsersManagementRemittanceView
 * - Pour les autres pays : UsersManagementView
 */
const UserManagementComponent = computed<Component>(() => {
  if (isEurope.value) {
    return defineAsyncComponent(
      () => import('@/views/UsersManagement/UsersManagementRemittanceView.vue'),
    )
  }
  return defineAsyncComponent(() => import('@/views/UsersManagement/UsersManagementView.vue'))
})
</script>

<template>
  <div class="user-management-wrapper">
    <Suspense>
      <template #default>
        <component :is="UserManagementComponent" />
      </template>

      <template #fallback>
        <div class="loading">
          <p>Chargement de la gestion des utilisateurs...</p>
        </div>
      </template>
    </Suspense>
  </div>
</template>

<style scoped>
.user-management-wrapper {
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
