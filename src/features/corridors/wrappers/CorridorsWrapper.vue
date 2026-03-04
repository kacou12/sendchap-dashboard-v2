<template>
  <div>
    <CorridorsUemoaView v-if="isUEMOA" />
  </div>
</template>

<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isUEMOA } = storeToRefs(useScopeStore())

const CorridorsUemoaView = defineAsyncComponent(
  () => import('../views/uemoa/CorridorsUemoaView.vue'),
)
</script>
