<template>
  <div>
    <CustomButton type="ghost" @click="downloadTransactionFile" class="group">
      <Download class="mr-2 group-hover:text-primary-50 transition-colors" />
    </CustomButton>
  </div>
</template>

<script setup lang="ts">
import CustomButton from '@/components/buttons/customButton.vue'
import type { TransactionReportResponse } from '@/services/transactions/transaction-type'
import { FileDownIcon, Download } from 'lucide-vue-next'
import type { PropType } from 'vue'
defineProps({
  report: {
    type: Object as PropType<TransactionReportResponse>,
    required: true,
  },
})

const downloadTransactionFile = () => {}
</script>

<style scoped></style>
