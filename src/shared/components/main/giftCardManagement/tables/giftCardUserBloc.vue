<template>
  <div
    class="flex items-center gap-2 font-worksans cursor-pointer"
    v-if="giftCardTransaction.payer_name"
    @click="
      $router.push({
        name: AppRoute.USERS_MANAGEMENT_USER.name,
        params: { id: giftCardTransaction.user.id },
      })
    "
  >
    <!-- <img class="w-11 h-11 rounded-full" :src="defaultImage" alt="User" /> -->
    <section class="flex flex-col gap-1">
      <p class="text-sm text-neutral-10 font-medium line-clamp-1">
        {{ giftCardTransaction.payer_name }}
      </p>
      <p class="text-sm text-neutral-20">
        {{ formatPhoneNumber(giftCardTransaction!.payer_phone) }}
      </p>
    </section>
  </div>

  <div v-else class="py-2">
    <p class="text-sm text-neutral-20">no user infos</p>
  </div>
</template>

<script setup lang="ts">
import { AppRoute } from '@/core/constants/app-route'
import { formatPhoneNumber } from '@/shared/lib/utils'
import type { GiftCardTransactionResponse } from '@/services/giftcard/giftcard-type'
import { computed, type PropType } from 'vue'

const { giftCardTransaction } = defineProps({
  giftCardTransaction: {
    type: Object as PropType<GiftCardTransactionResponse>,
    required: true,
  },
})

// const defaultImage = computed(() => {

//     return new URL(`/src/assets/images/avatar/${giftCardTransaction!.user?.avatar.split(".")[0]}.png`, import.meta.url).href;

// });
</script>

<style scoped></style>
