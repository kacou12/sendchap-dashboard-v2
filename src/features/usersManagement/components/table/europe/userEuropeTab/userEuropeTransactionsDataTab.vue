<template>
  <div class="w-full flex flex-col justify-center items-center h-[200px]">
    <!-- <CommonDataTable
      :default-page="filters.page"
      :total="transactionsData?.metadata.count ?? 10"
      :columns="userRecentsTransactionsColumn"
      :data="transactionsData?.items ?? []"
      @go-to-page="goToPage"
      @prev-page="prevPage"
      @next-page="nextPage"
    >
    </CommonDataTable> -->
    <p>Aucune transaction(s)</p>
  </div>
</template>
''

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
// import { useTransactionFiltersStore } from '@/shared/stores/useTransactionFilterStore'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { useUserQuery } from '@/features/usersManagement/composables/useUserQueries'
const route = useRoute()

// const filters = useTransactionFiltersStore()
const {
  data: userData,
  isSuccess,
  isLoading,
  refetch,
  isFetched,
} = useUserQuery(route.params.id as string)
// const { data: transactionsData, isFetched: isFetchedTransactions } = useTransactionsFiltersQuery(
//   route.params.id as string,
// )
const { startLoadingSkeleton, stopLoadingSkeleton } = useLoaderStore()

onMounted(async () => {
  refetch()

  // data.value = await getData()
})

const nextPage = async () => {
  //   filters.page = filters.page + 1
  startLoadingSkeleton()
}
const goToPage = async (page: number) => {
  //   filters.page = page
  startLoadingSkeleton()
}

const prevPage = async () => {
  //   filters.page = filters.page - 1
  startLoadingSkeleton()
}
</script>

<style scoped></style>
