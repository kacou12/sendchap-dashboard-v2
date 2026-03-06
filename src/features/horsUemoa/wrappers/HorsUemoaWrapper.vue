<template>
  <div>
    <HorsUemoaView v-if="isUEMOA" />
  </div>
</template>

<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isUEMOA } = storeToRefs(useScopeStore())

const HorsUemoaView = defineAsyncComponent(() => import('../views/HorsUemoaView.vue'))
</script>
