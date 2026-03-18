<template>
  <section class="border-b border-b-neutral-60 p-3">
    <div
      class="bg-primary-50/10 rounded-xl border border-purple-500/50 p-2 flex items-center gap-2"
    >
      <img :src="regionImage" :alt="regionLabel" class="w-5 h-5 object-contain rounded-sm" />
      <p class="text-xs text-primary-50">{{ regionLabel }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useScopeStore } from '@/shared/composables/useScope'

const { isUEMOA, isCEMAC, isEurope, isCanada } = storeToRefs(useScopeStore())

const regionImage = computed(() => {
  if (isUEMOA.value) return '/images/regions/Logo_UEMOA.png'
  if (isCEMAC.value) return '/images/regions/logo_CEMAC.jpeg'
  if (isEurope.value) return '/images/regions/logo_EUROPE.webp'
  if (isCanada.value) return 'https://flagcdn.com/w80/ca.png'
  return '/images/regions/Logo_UEMOA.png'
})

const regionLabel = computed(() => {
  if (isUEMOA.value) return 'Zone UEMOA'
  if (isCEMAC.value) return 'Zone CEMAC'
  if (isEurope.value) return 'Zone Europe'
  if (isCanada.value) return 'Canada'
  return 'Zone UEMOA'
})
</script>
