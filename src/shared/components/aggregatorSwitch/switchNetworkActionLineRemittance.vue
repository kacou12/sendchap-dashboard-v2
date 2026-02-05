<template>
  <article class="flex justify-between items-center">
    <div class="flex justify-between items-center gap-2">
      <div>
        <img class="w-[32px] h-[26px] rounded-sm" :src="country_type.image_url" alt="" />
      </div>
      <p class="font-medium xs:text-xs text-sm">{{ country_type.name }}</p>
    </div>

    <!-- <CommonSwitch></CommonSwitch> -->
    <CommonBigSwitch v-model="isActive"></CommonBigSwitch>
  </article>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import CommonBigSwitch from '../common/commonBigSwitch.vue'

const isActive = defineModel({ type: Boolean, required: true })

defineProps({
  country_type: {
    type: Object as PropType<{ id: string; name: string; image_url: string }>,
    required: true,
  },
})
</script>

<style scoped></style>
