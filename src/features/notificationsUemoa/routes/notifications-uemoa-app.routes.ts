import type { RouteDetail } from '@/core/constants/app-route'
import { NotificationsUemoaRouteApi } from '../services/notifications-uemoa-constants'

export const notificationsUemoaAppRoutes = {
  NOTIFICATIONS_UEMOA: {
    name: 'notifications-uemoa',
    path: 'notifications-uemoa',
    v1_object: NotificationsUemoaRouteApi.default,
  },
} as const satisfies Record<string, RouteDetail>
