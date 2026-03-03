<template>
  <div
    class="flex items-center gap-2 font-worksans cursor-pointer min-w-[100px]"
    @click="$router.push({ name: 'users-management-user', params: { id: user.id } })"
  >
    <img class="w-11 h-11 rounded-full" :src="defaultImage" @error="setAltImg" alt="User" />

    <!-- <img class="w-11 h-11 rounded-full" v-if="user.avatar" :src="defaultImage" alt="User" />
        <UserCircleIcon class="w-11 h-11 rounded-full" v-else /> -->
    <section class="flex flex-col gap-0.5">
      <p class="text-xs xl:text-sm text-neutral-10 font-medium">{{ fullName() }}</p>
      <p v-if="user.email" class="text-xs text-neutral-40">{{ formatPhoneNumber(user.phone) }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { UserCircleIcon } from 'lucide-vue-next'
import { onBeforeMount, type PropType } from 'vue'
import type { UserRemittanceResponse, UserResponse } from '../services/user-type'
import { formatPhoneNumber } from '@/shared/helpers/common.helpers'

const { user } = defineProps({
  user: {
    type: Object as PropType<UserResponse | UserRemittanceResponse>,
    required: true,
  },
})

// onBeforeMount(() => {
//     if(user.firstname == "user") {

//     }
// })

const defaultImage = new URL(
  `/src/assets/images/avatar/${user.avatar.split('.')[0]}.png`,
  import.meta.url,
).href

const setAltImg = (event: any) => {
  event.target.src = new URL(`/src/assets/images/default_user.png`, import.meta.url).href
}

const fullName = () => {
  return `${user.firstname ?? ''} ${user.lastname ?? ''}`
}
</script>

<style scoped></style>
