<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { scope } = storeToRefs(useScopeStore())

const GiftCardManagementView = defineAsyncComponent(
  () => import('../views/GiftCardManagementView.vue'),
)
</script>

<template>
  <div class="gift-card-management-wrapper">
    <GiftCardManagementView
      v-if="scope === 'uemoa' || scope === 'cemac' || scope === 'europe'"
    />
  </div>
</template>

<style scoped>
.gift-card-management-wrapper {
  width: 100%;
  min-height: 100vh;
}
</style>
