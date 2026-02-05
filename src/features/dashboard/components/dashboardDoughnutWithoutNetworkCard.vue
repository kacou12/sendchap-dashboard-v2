<template>
  <div
    v-if="!isLoadingFilters"
    class="bg-white p-5 rounded-xl shadow border border-neutral-70 flex flex-col justify-between gap-6 font-worksans"
  >
    <section class="flex justify-between items-end xl:h-[150px] h-[100px] space-x-3">
      <!-- chart doughnut -->

      <!-- informations transaction -->
      <div class="flex h-full flex-col w-full xl:justify-between justify-around pt-2">
        <article class="flex justify-between w-full">
          <p class="font-medium text-[16px]">{{ title }}</p>
        </article>

        <div>
          <article class="mb-2">
            <p class="text-sm font-medium text-neutral-20">{{ subTitle }}</p>
          </article>

          <article class="flex justify-between items-center">
            <p class="font-merriweathersans font-bold text-lg xl:text-[28px]">
              {{ isMoney ? formatPrice(data.total) : data.total }}
            </p>
            <!-- <CommonBadge
              v-if="currentPercentage != 0"
              :type="isUp ? 'up' : 'down'"
              :value="currentPercentage.toFixed(2)"
            ></CommonBadge> -->
          </article>
        </div>
      </div>
    </section>

    <section v-if="data.total == 0">
      <div class="my-2 h-[1px] bg-neutral-70 mx-4"></div>

      <p class="text-sm font-medium text-neutral-20 mx-5 text-center">
        Aucune carte cadeau trouvée
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
interface CustomDataPoint {
  id: string
  value: number
  label: string
  amount: string
  percentage: string
  color: string
}

import CommonBadge from '@/shared/components/common/commonBadge.vue'
import { formatPrice } from '@/shared/helpers/common.helpers'
import type { CustomGiftCardDataBloc } from '@/features/dashboard/services/dashboard-alpha-type'
import { computed, type PropType } from 'vue'

const { data, isLoadingFilters } = defineProps({
  title: {
    type: String,
    required: false,
    default: "Envoi d'argent inter reseau",
  },
  subTitle: {
    type: String,
    required: true,
    // default: "Transaction de la journée"
  },
  isMoney: {
    type: Boolean,
    required: false,
    default: true,
  },
  showNetworkDetails: {
    type: Boolean,
    required: false,
    default: true,
  },
  data: {
    type: Object as PropType<CustomGiftCardDataBloc>,
    required: true,
  },

  isLoadingFilters: {
    type: Boolean,
    required: true,
  },
})
</script>

<style scoped>
.card {
  width: 300px;
}
</style>
