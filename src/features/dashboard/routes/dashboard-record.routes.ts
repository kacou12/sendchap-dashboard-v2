// features/auth/routes.ts

import type { RouteRecordRaw } from 'vue-router'
import { dashboardAppRoutes } from './dashboard-app.routes'
// import DashboardWrapper from '../wrappers/DashboardWrapper.vue'

export const dashboardRecordRoutes: RouteRecordRaw[] = [
  {
    path: dashboardAppRoutes.DASHBOARD.path,
    name: dashboardAppRoutes.DASHBOARD.name,
    // component: DashboardWrapper,
    component: () => import('../wrappers/DashboardWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
