<template>
  <div class="flex justify-center items-center gap-2">
    <img
      v-if="country?.iso_code"
      :src="`https://flagcdn.com/16x12/${country.iso_code.toLowerCase()}.png`"
      :alt="country.name"
      class="w-4 h-3"
    />
    <span class="text-sm text-neutral-10">{{ country?.name ?? 'N/A' }}</span>
  </div>
</template>

<script setup lang="ts">
import type { CountryResponse } from '@/features/countries/services/countries-type'

defineProps<{
  country?: CountryResponse
}>()
</script>
