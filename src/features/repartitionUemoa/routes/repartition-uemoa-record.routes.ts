import type { RouteRecordRaw } from 'vue-router'
import { repartitionUemoaAppRoutes } from './repartition-uemoa-app.routes'

export const repartitionUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: repartitionUemoaAppRoutes.REPARTITION_UEMOA.path,
    name: repartitionUemoaAppRoutes.REPARTITION_UEMOA.name,
    component: () => import('../views/RepartitionUemoaView.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
