import type { RouteDetail } from '@/core/constants/app-route'
import { DashboardRouteApi } from '../services/dashboard-constants'

export const dashboardAppRoutes = {
  DASHBOARD: {
    name: 'dashboard',
    path: 'dashboard',
    v1_object: DashboardRouteApi.default,
  },
} as const satisfies Record<string, RouteDetail>
