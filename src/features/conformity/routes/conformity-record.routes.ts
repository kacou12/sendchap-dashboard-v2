import type { RouteRecordRaw } from 'vue-router'
import { conformityAppRoutes } from './conformity-app.routes'

export const conformityRecordRoutes: RouteRecordRaw[] = [
  {
    path: conformityAppRoutes.CONFORMITY.path,
    name: conformityAppRoutes.CONFORMITY.name,
    component: () => import('../wrappers/ConformityWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
