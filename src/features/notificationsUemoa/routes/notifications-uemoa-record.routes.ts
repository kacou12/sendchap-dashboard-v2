import type { RouteRecordRaw } from 'vue-router'
import { notificationsUemoaAppRoutes } from './notifications-uemoa-app.routes'

export const notificationsUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: notificationsUemoaAppRoutes.NOTIFICATIONS_UEMOA.path,
    name: notificationsUemoaAppRoutes.NOTIFICATIONS_UEMOA.name,
    component: () => import('../views/NotificationsUemoaView.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
