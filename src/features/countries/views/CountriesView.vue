<template>
  <div class="px-4 bg-white">
    <header class="flex justify-between items-center">
      <div class="mb-6 space-y-1">
        <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
          Pays
        </h1>
        <p class="text-neutral-30 text-sm font-normal">Gestion des pays</p>
      </div>

      <div>
        <!-- <notification-icon></notification-icon> -->
      </div>
    </header>

    <div class="h-[1px] bg-neutral-70 my-5"></div>

    <section class="flex flex-col sm:flex-row justify-between mb-4">
      <SearchBar
        :is-loading="isFetching && filters.q !== undefined"
        v-model="filters.q"
        class="w-full sm:w-[28%] sm:my-0 my-5"
      ></SearchBar>
      <div>
        <AddCountryModal></AddCountryModal>
      </div>
    </section>

    <!-- providers table -->
    <CommonDataTable
      :default-page="filters.page"
      :dynamic-width-columns="false"
      :total="countriesData?.total ?? 0"
      :columns="countriesColumn"
      :data="countriesData?.items ?? []"
      @prev-page="prevPage"
      @next-page="nextPage"
      @go-to-page="goToPage"
    >
    </CommonDataTable>
  </div>
</template>

<script setup lang="ts">
import AddCountryModal from '@/features/countries/components/addCountryModal.vue'
import { countriesColumn } from '@/features/countries/components/tables/countriesColumn'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'

import { useCountryFiltersQuery } from '@/features/countries/composables/useCountryQueries'
import SearchBar from '@/shared/components/users/SearchBar.vue'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { useRoute } from 'vue-router'

const { data: countriesData, isFetched, filters, isFetching } = useCountryFiltersQuery()
const { startLoadingSkeleton } = useLoaderStore()

const route = useRoute()

const nextPage = async () => {
  filters.page = filters.page + 1
  startLoadingSkeleton()
}
const goToPage = async (page: number) => {
  filters.page = page
  startLoadingSkeleton()
}

const prevPage = async () => {
  filters.page = filters.page - 1
  startLoadingSkeleton()
}
</script>

<style scoped></style>
