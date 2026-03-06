<template>
  <div>
    <ConformityView v-if="isUEMOA" />
  </div>
</template>

<script setup lang="ts">
import { useScopeStore } from '@/shared/composables/useScope'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'

const { isUEMOA } = storeToRefs(useScopeStore())

const ConformityView = defineAsyncComponent(() => import('../views/ConformityView.vue'))
</script>
