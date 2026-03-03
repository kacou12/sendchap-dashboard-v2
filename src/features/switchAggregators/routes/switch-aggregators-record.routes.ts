import type { RouteRecordRaw } from 'vue-router'
import { switchAggregatorsAppRoutes } from './switch-aggregators-app.routes'

export const switchAggregatorsRecordRoutes: RouteRecordRaw[] = [
  {
    path: switchAggregatorsAppRoutes.AGGREGATOR_SWITCH.path,
    name: switchAggregatorsAppRoutes.AGGREGATOR_SWITCH.name,
    component: () => import('../wrappers/SwitchAggregatorsWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
