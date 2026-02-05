<template>
  <div>
    <h2>Indicateur des stocks disponibles par type de carte cadeau</h2>
    <section
      class="h-[200px] grid md:grid-cols-2 lg:grid-cols-3 gap-2 2xl:gap-20 w-full"
      v-if="isFetched && allGiftCardData!.length > 0"
    >
      <GiftCardManagementCard
        :gift-card="giftCard"
        v-for="giftCard in allGiftCardData"
        :key="giftCard.id"
      >
      </GiftCardManagementCard>
    </section>
    <section v-else class="h-[200px] flex justify-center items-center">
      <p>Aucune carte cadeau pour le moment</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useAllGiftCardsQuery } from '@/composables/queries/useGiftCardQueries'
import GiftCardManagementCard from './giftCardManagementCard.vue'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'

const {
  data: allGiftCardData,
  isFetched,
  isLoading,
  isSuccess,
  isFetching,
} = useAllGiftCardsQuery()
const { startLoadingSkeleton, stopLoadingSkeleton } = useLoaderStore()
</script>

<style scoped></style>
