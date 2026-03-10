import type { RouteRecordRaw } from 'vue-router'
import { overviewUemoaAppRoutes } from './overview-uemoa-app.routes'

export const overviewUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: overviewUemoaAppRoutes.OVERVIEW_UEMOA.path,
    name: overviewUemoaAppRoutes.OVERVIEW_UEMOA.name,
    component: () => import('../views/OverviewUemoaView.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
