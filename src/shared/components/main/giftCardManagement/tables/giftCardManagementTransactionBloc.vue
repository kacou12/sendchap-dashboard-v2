<template>
  <div>
    <!-- @click="$router.push({ name: 'administration-user', params: { id: 1 } })" -->
    <section class="flex items-center gap-3 font-worksans">
      <img
        class="w-11 h-11 rounded-full"
        :src="giftCardTransaction.giftcard?.image_url ?? 'https://picsum.photos/200/300'"
        alt="User"
      />
      <section class="flex flex-col gap-1">
        <p class="text-sm text-neutral-10 font-medium">
          {{ giftCardTransaction.giftcard?.product ?? 'aucun nom' }}
        </p>
        <p class="text-sm text-neutral-20">{{ giftCardTransaction.giftcard?.code }}</p>
      </section>
    </section>
    <section></section>
  </div>
</template>

<script setup lang="ts">
import type { GiftCardTransactionResponse } from '@/services/giftcard/giftcard-type'
import type { PropType } from 'vue'

const { giftCardTransaction } = defineProps({
  giftCardTransaction: {
    type: Object as PropType<GiftCardTransactionResponse>,
    required: true,
  },
})

// const defaultImage = new URL(purchasingCard.img, import.meta.url).href;
</script>

<style scoped></style>
