import { useQuery } from '@tanstack/vue-query'
import { computed, reactive, watch } from 'vue'
import {
  getMockUemoaTransactions,
  type TransactionUemoaFiltersPayload,
} from '../mocks/transaction-mock'
import { transactionQueryKeys } from '../services/transaction-query-keys'

export function useTransactionUemoaQuery() {
  const initialFilters: TransactionUemoaFiltersPayload = {
    query: undefined,
    pagination: {
      page: 1,
      limit: 10,
      direction: 'desc',
      order: 'created_at',
    },
    status: undefined,
    state: undefined,
    type: undefined,
    payerProvider: undefined,
    beneficiaryProvider: undefined,
    payerCountry: undefined,
    destinationZone: undefined,
    startDate: undefined,
    endDate: undefined,
  }

  const filters = reactive<TransactionUemoaFiltersPayload>({ ...initialFilters })

  const query = useQuery({
    queryKey: computed(() => transactionQueryKeys.uemoaFilters({ ...filters })),
    // TODO: remplacer par fetchFilterTransactions() quand l'API est prête
    queryFn: () => Promise.resolve(getMockUemoaTransactions({ ...filters })),
  })

  // Reset page quand les filtres hors pagination changent
  watch(
    () => ({
      query: filters.query,
      status: filters.status,
      state: filters.state,
      type: filters.type,
      payerProvider: filters.payerProvider,
      beneficiaryProvider: filters.beneficiaryProvider,
      payerCountry: filters.payerCountry,
      destinationZone: filters.destinationZone,
      startDate: filters.startDate,
      endDate: filters.endDate,
    }),
    () => {
      filters.pagination.page = 1
    },
    { deep: true },
  )

  const nextPage = () => {
    filters.pagination.page += 1
  }

  const prevPage = () => {
    filters.pagination.page -= 1
  }

  const goToPage = (page: number) => {
    filters.pagination.page = page
  }

  return {
    ...query,
    filters,
    nextPage,
    prevPage,
    goToPage,
  }
}
