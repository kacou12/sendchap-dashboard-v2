import type { RouteDetail } from '@/core/constants/app-route'

export const savingsAccountAppRoutes = {
  SAVINGS_ACCOUNT: {
    name: 'savings-account',
    path: 'savings-account',
    v1_object: null,
  },
} as const satisfies Record<string, RouteDetail>
