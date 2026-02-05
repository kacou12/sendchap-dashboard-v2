<template>
  <div class="h-[calc(100vh-325px)] overflow-y-auto">
    <section class="w-full" v-if="logs.length > 0">
      <CommonDataTable
        :page-size="logs.length"
        ref="my-table"
        :default-page="1"
        :total="logs.length"
        :columns="transactionLogsColumns"
        :data="logs"
        :show-pagination="false"
      >
      </CommonDataTable>
    </section>
    <section
      v-else
      class="w-full text-center text-gray-500 h-full flex flex-col items-center justify-center"
    >
      No transaction logs found.
    </section>
  </div>
</template>

<script setup lang="ts">
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import type { TransactionLogDetailsWeb } from '@/types/transaction.types'
import type { PropType } from 'vue'
import { transactionLogsColumns } from './transactionLogsColumn'

const { logs } = defineProps({
  logs: {
    type: Array as PropType<TransactionLogDetailsWeb[]>,
    required: true,
  },
})
</script>

<style scoped></style>
