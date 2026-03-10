import type { RouteDetail } from '@/core/constants/app-route'
import { OverviewUemoaRouteApi } from '../services/overview-uemoa-constants'

export const overviewUemoaAppRoutes = {
  OVERVIEW_UEMOA: {
    name: 'overview-uemoa',
    path: 'overview-uemoa',
    v1_object: OverviewUemoaRouteApi.default,
  },
} as const satisfies Record<string, RouteDetail>
