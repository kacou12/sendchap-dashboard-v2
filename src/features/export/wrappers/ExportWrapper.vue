<template>
  <div>
    <ExportView />
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const ExportView = defineAsyncComponent(() => import('../views/ExportView.vue'))
</script>
