import type { RouteRecordRaw } from 'vue-router'
import { reportsUemoaAppRoutes } from './reports-uemoa-app.routes'

export const reportsUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: reportsUemoaAppRoutes.REPORTS_UEMOA.path,
    name: reportsUemoaAppRoutes.REPORTS_UEMOA.name,
    component: () => import('../views/ReportsUemoaView.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
