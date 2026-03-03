import type { RouteDetail } from '@/core/constants/app-route'
import { TransactionRoutesApi } from '../services/transaction-constants'

export const transactionsAppRoutes = {
  TRANSACTIONS: {
    name: 'transactions',
    path: 'transactions',
    v1_object: TransactionRoutesApi.default,
  },
} as const satisfies Record<string, RouteDetail>
