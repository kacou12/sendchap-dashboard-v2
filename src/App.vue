<template>
  <div ref="el" class="h-screen">
    <!-- <toastContainers /> -->
    <transition name="fade">
      <LoadingBar v-if="loading"></LoadingBar>
    </transition>
    <transition name="fade">
      <LoadingBar v-if="isLoadingTransaction"></LoadingBar>
    </transition>

    <RouterView class="font-worksans" />
    <!-- <router-view class="font-worksans" v-slot="{ Component }">
      <Transition name="fade" :appear="true">
        <component :is="Component" />
      </Transition>
    </router-view> -->
    <VueQueryDevtools />
  </div>
</template>
<script setup lang="ts">
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import LoadingBar from '@/shared/components/loadingBar.vue'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { useIsFetching } from '@tanstack/vue-query'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useToast } from 'vue-toastification'

const { isLoading: loading, isLoadingTransaction } = storeToRefs(useLoaderStore())

const route = useRoute()
const isVisited = ref(false)
const toast = useToast()

const { user } = storeToRefs(useAuthStore())

const isFetching = useIsFetching()
// { queryKey: [adminQueryKeys.adminFilters] }

// useIsLo

const { startLoading, stopLoading, stopLoadingSkeleton } = useLoaderStore()

// const { isFetched, data: countriesData, isSuccess } = useCountryFiltersQuery(
//   !!user.value
// );

const { setCurrentCountry } = useCountryStore()

// ENABLE TO FETCH COUNTRY
// onBeforeMount(async () => {
//   let data = await refetch();
//   setListCountries(countriesData.value?.items!);
// });

watch(
  isFetching,
  (newValue) => {
    if (newValue > 0 && isVisited.value == false) {
      startLoading()

      isVisited.value = true
    }
    if (newValue == 0) {
      stopLoadingSkeleton()
      stopLoading()
    }
  },
  { immediate: true },
)
</script>

<style scoped>
:root {
  --ms-spinner-color: #fab529;

  --ms-tag-bg: #fab529;

  --ms-group-label-bg-selected: #fab529;

  --ms-group-label-bg-selected-pointed: #fab529;

  --ms-option-bg-selected: #fab529;

  --ms-option-bg-selected-pointed: #166fb8;
}

.dp__theme_light {
  --dp-primary-color: #fab529;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
