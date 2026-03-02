import type { TransactionUemoaFiltersPayload } from '../mocks/transaction-mock'

export const transactionQueryKeys = {
  uemoaFilters: (filters: TransactionUemoaFiltersPayload) => [
    'transactionUemoaFilters',
    { page: filters.pagination.page },
    { limit: filters.pagination.limit },
    { status: filters.status },
    { state: filters.state },
    { query: filters.query },
  ],
}
