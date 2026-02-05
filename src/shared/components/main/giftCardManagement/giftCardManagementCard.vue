<template>
  <div class="flex bg-white rounded-md gap-3 border border-neutral-80 shadow p-4 w-full">
    <section class="w-[50%] max-w-[140px]">
      <img
        class="w-full h-full"
        :src="giftCard.image_url ?? 'http://placehold.jp/150x150.png'"
        alt=""
      />
    </section>
    <section class="flex-1">
      <div class="flex flex-col justify-between h-full">
        <article class="space-y-1">
          <p class="font-semibold text-[16px] text-neutral-10">{{ giftCard.brand }}</p>
          <p class="text-sm font-normal">{{ formatPrice(giftCard.price_in_cfa) }}</p>
          <p class="text-sm font-normal">{{ formatRelativeDate(new Date(giftCard.created_at)) }}</p>
        </article>

        <div class="w-full">
          <!-- <GiftCardAmountModal id="1"></GiftCardAmountModal> -->
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { formatPrice, formatRelativeDate } from '@/shared/lib/utils'
import type { GiftCardResponse } from '@/services/giftcard/giftcard-type'
import type { PropType } from 'vue'

defineProps({
  giftCard: {
    type: Object as PropType<GiftCardResponse>,
    required: true,
  },
})
</script>

<style scoped></style>
