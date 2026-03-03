<template>
  <div>
    <SwitchAggregatorsUemoaView v-if="isUEMOA" />
  </div>
</template>

<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isUEMOA } = storeToRefs(useScopeStore())

const SwitchAggregatorsUemoaView = defineAsyncComponent(
  () => import('../views/uemoa/SwitchAggregatorsUemoaView.vue'),
)
</script>
