<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isEurope } = storeToRefs(useScopeStore())

const UsersManagementView = defineAsyncComponent(() => import('../views/UsersManagementView.vue'))
const UsersManagementRemittanceView = defineAsyncComponent(
  () => import('../views/UsersManagementRemittanceView.vue'),
)
</script>

<template>
  <div class="users-management-wrapper">
    <UsersManagementRemittanceView v-if="isEurope" />
    <UsersManagementView v-else />
  </div>
</template>

<style scoped>
.users-management-wrapper {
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
