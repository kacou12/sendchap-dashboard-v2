<template>
  <div class="px-4 bg-white">
    <header class="flex justify-between items-center">
      <div class="mb-6 space-y-1">
        <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
          Administration
        </h1>
        <p class="text-neutral-30 text-sm font-normal">Gestion des administrateurs</p>
      </div>

      <div>
        <!-- <notification-icon></notification-icon> -->
      </div>
    </header>

    <div class="flex flex-col sm:flex-row justify-between my-4">
      <section class="flex gap-2 items-center">
        <p class="text-[18px] font-semibold">Equipe Send Chap</p>
        <div>
          <span
            v-if="isFetched"
            class="text-xs font-medium px-[5px] py-[1px] rounded-xl border text-[#633DA5] border-[#633DA5]"
            >{{ adminsData!.metadata.count }} Personne(s)</span
          >
        </div>
      </section>
      <section class="sm:my-0 my-5">
        <!-- <CommonButton @action="console.log('wapiti')" title="Créer un compte"></CommonButton> -->

        <AddAdminAccountModal> </AddAdminAccountModal>
      </section>
    </div>

    <div class="h-[1px] bg-neutral-70 my-5"></div>

    <section class="flex flex-col sm:flex-row justify-between mb-4">
      <div class="flex gap-3">
        <CommonSelect
          title="Trier par"
          :elements="[
            { name: 'Tout', value: 'all' },
            { name: 'En cours', value: 'en cours' },
            { name: 'Termine', value: 'termine' },
          ]"
        >
          <template #icon>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 4V13H18.25L15.25 16.75L12.25 13H14.5V4H16ZM10 14.5V16H3.25V14.5H10ZM11.5 9.25V10.75H3.25V9.25H11.5ZM11.5 4V5.5H3.25V4H11.5Z"
                fill="#666666"
              />
            </svg>
          </template>
        </CommonSelect>
      </div>
      <SearchBar
        :is-loading="isFetching && filters.query !== undefined"
        v-model="filters.query"
        class="w-full sm:w-[28%] sm:my-0 my-5"
      ></SearchBar>
    </section>

    <!-- Transactions table -->
    <CommonDataTable
      :default-page="filters.pagination.page"
      :dynamic-width-columns="false"
      :total="adminsData?.metadata.count ?? 0"
      :columns="administrationColumn"
      :data="adminsData?.items ?? []"
      @prev-page="prevPage"
      @next-page="nextPage"
      @go-to-page="goToPage"
    >
    </CommonDataTable>
  </div>
</template>

<script setup lang="ts">
import { administrationColumn } from '@/features/admins/components/tables/administrationColumn'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import AddAdminAccountModal from '@/shared/components/modals/addAdminAccountModal.vue'

import SearchBar from '@/shared/components/users/SearchBar.vue'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
// import type { AdministrationType } from '@/interfaces/datatable.interface';
import { useAdminsFiltersQuery } from '@/shared/composables/queries/useAdminQueries'
import { useRoute } from 'vue-router'

const {
  data: adminsData,
  isFetched,
  filters,
  isLoading,
  isSuccess,
  isFetching,
} = useAdminsFiltersQuery()
const { startLoadingSkeleton, stopLoadingSkeleton } = useLoaderStore()

const route = useRoute()

const nextPage = async () => {
  filters.pagination.page = filters.pagination.page + 1
  startLoadingSkeleton()
}
const goToPage = async (page: number) => {
  filters.pagination.page = page
  startLoadingSkeleton()
}

const prevPage = async () => {
  filters.pagination.page = filters.pagination.page - 1
  startLoadingSkeleton()
}
</script>

<style scoped></style>
