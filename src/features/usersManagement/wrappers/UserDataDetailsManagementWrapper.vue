<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { scope } = storeToRefs(useScopeStore())

const UserDataDetailsManagementUemoaView = defineAsyncComponent(
  () => import('../views/uemoa/UserDataDetailsManagementUemoaView.vue'),
)
const UserDataDetailsManagementEuropeView = defineAsyncComponent(
  () => import('../views/europe/UserDataDetailsManagementEuropeView.vue'),
)
</script>

<template>
  <div class="users-management-wrapper">
    <UserDataDetailsManagementEuropeView v-if="scope == 'europe'" />
    <UserDataDetailsManagementUemoaView v-else-if="scope == 'uemoa'" />
  </div>
</template>

<style scoped>
/* .users-management-wrapper {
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
