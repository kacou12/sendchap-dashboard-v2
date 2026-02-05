<template>
  <div class="space-y-5 w-full">
    <section v-if="!hasData" class="flex-1 flex flex-col md:justify-between gap-3 md:h-40 h-80">
      <div class="flex-1 flex justify-center items-center rounded-md bg-neutral-80">
        <p class="text-neutral-40 text-sm font-normal">Pièce non jointe</p>
      </div>
      <div class="flex-1 flex justify-center items-center h-full bg-neutral-80 rounded-md">
        <p class="text-neutral-40 text-sm font-normal">Pièce non jointe</p>
      </div>
    </section>
    <section v-else class="flex-1 md:grid grid-cols-2 md:gap-4">
      <div
        v-for="(file, index) in user.account_verification!.files"
        :key="index"
        @click="() => showImg(index)"
        class="flex-1 flex justify-center items-center cursor-pointer bg-neutral-80 md:h-40 h-80"
      >
        <img class="w-full h-full bg-cover rounded-md" :src="file" alt="" />
      </div>
      <vue-easy-lightbox
        :visible="visibleRef"
        :imgs="user.account_verification!.files"
        :index="indexRef"
        @hide="onHide"
      ></vue-easy-lightbox>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { FullUserResponse, UserResponse } from '@/services/users/user-type'
import { computed, ref, type PropType } from 'vue'
const visibleRef = ref(false)
const indexRef = ref(0)
const showImg = (index: number) => {
  indexRef.value = index
  visibleRef.value = true
}
const onHide = () => (visibleRef.value = false)

const { user } = defineProps({
  user: {
    type: Object as PropType<FullUserResponse>,
    required: true,
  },
})

const hasData = computed(() => {
  return (
    user.account_verification?.files != undefined && user.account_verification?.files.length > 0
  )
})
</script>

<style scoped></style>
