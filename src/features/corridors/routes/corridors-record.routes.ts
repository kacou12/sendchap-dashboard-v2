import type { RouteRecordRaw } from 'vue-router'
import { corridorsAppRoutes } from './corridors-app.routes'

export const corridorsRecordRoutes: RouteRecordRaw[] = [
  {
    path: corridorsAppRoutes.CORRIDORS.path,
    name: corridorsAppRoutes.CORRIDORS.name,
    component: () => import('../wrappers/CorridorsWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
