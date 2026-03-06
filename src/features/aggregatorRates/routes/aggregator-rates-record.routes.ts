import type { RouteRecordRaw } from 'vue-router'
import { aggregatorRatesAppRoutes } from './aggregator-rates-app.routes'

export const aggregatorRatesRecordRoutes: RouteRecordRaw[] = [
  {
    path: aggregatorRatesAppRoutes.AGGREGATOR_RATES.path,
    name: aggregatorRatesAppRoutes.AGGREGATOR_RATES.name,
    component: () => import('../wrappers/AggregatorRatesWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
