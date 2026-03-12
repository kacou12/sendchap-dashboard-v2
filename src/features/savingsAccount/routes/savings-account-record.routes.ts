import type { RouteRecordRaw } from 'vue-router'
import SavingsAccountWrapper from '../wrappers/SavingsAccountWrapper.vue'
import { savingsAccountAppRoutes } from './savings-account-app.routes'

export const savingsAccountRecordRoutes: RouteRecordRaw[] = [
  {
    path: savingsAccountAppRoutes.SAVINGS_ACCOUNT.path,
    name: savingsAccountAppRoutes.SAVINGS_ACCOUNT.name,
    component: SavingsAccountWrapper,
    meta: { requiresAuth: true, requiresScope: true },
  },
]
