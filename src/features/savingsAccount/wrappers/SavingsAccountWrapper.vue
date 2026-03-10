<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { scope } = storeToRefs(useScopeStore())

const SavingsAccountUemoaView = defineAsyncComponent(
  () => import('../views/SavingsAccountUemoaView.vue'),
)
</script>

<template>
  <div class="savings-account-wrapper">
    <SavingsAccountUemoaView v-if="scope === 'uemoa'" />
  </div>
</template>

<style scoped>
.savings-account-wrapper {
  width: 100%;
  min-height: 100vh;
}
</style>
