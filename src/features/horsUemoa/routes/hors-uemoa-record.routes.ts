import type { RouteRecordRaw } from 'vue-router'
import { horsUemoaAppRoutes } from './hors-uemoa-app.routes'

export const horsUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: horsUemoaAppRoutes.HORS_UEMOA.path,
    name: horsUemoaAppRoutes.HORS_UEMOA.name,
    component: () => import('../wrappers/HorsUemoaWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
