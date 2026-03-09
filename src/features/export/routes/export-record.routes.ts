import type { RouteRecordRaw } from 'vue-router'
import { exportAppRoutes } from './export-app.routes'

export const exportRecordRoutes: RouteRecordRaw[] = [
  {
    path: exportAppRoutes.EXPORT.path,
    name: exportAppRoutes.EXPORT.name,
    component: () => import('../wrappers/ExportWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
