// features/auth/routes.ts

import type { RouteRecordRaw } from 'vue-router'
import { transactionsAppRoutes } from './transactions-app.routes'
// import DashboardWrapper from '../wrappers/DashboardWrapper.vue'

export const transactionsRecordRoutes: RouteRecordRaw[] = [
  {
    path: transactionsAppRoutes.TRANSACTIONS.path,
    name: transactionsAppRoutes.TRANSACTIONS.name,
    // component: TransactionsWrapper,
    component: () => import('../wrappers/TransactionsWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
