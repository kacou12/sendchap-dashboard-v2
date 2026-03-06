import type { RouteDetail } from '@/core/constants/app-route'

export const aggregatorRatesAppRoutes = {
  AGGREGATOR_RATES: {
    name: 'aggregator-rates',
    path: 'aggregator-rates',
    v1_object: '/admin/api/v1/aggregator/rates',
  },
} as const satisfies Record<string, RouteDetail>
