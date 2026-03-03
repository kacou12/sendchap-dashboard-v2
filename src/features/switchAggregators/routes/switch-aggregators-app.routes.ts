import type { RouteDetail } from '@/core/constants/app-route'

export const switchAggregatorsAppRoutes = {
  AGGREGATOR_SWITCH: {
    name: 'aggregator-switch',
    path: 'aggregator-switch',
    v1_object: null,
  },
} as const satisfies Record<string, RouteDetail>
