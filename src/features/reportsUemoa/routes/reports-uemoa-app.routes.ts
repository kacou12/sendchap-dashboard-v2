import type { RouteDetail } from '@/core/constants/app-route'
import { ReportsUemoaRouteApi } from '../services/reports-uemoa-constants'

export const reportsUemoaAppRoutes = {
  REPORTS_UEMOA: {
    name: 'reports-uemoa',
    path: 'reports-uemoa',
    v1_object: ReportsUemoaRouteApi.default,
  },
} as const satisfies Record<string, RouteDetail>
