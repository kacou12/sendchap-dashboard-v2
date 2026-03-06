import type { RouteDetail } from '@/core/constants/app-route'

export const horsUemoaAppRoutes = {
  HORS_UEMOA: {
    name: 'hors-uemoa',
    path: 'hors-uemoa',
    v1_object: '/admin/api/v1/hors-uemoa/destinations',
  },
} as const satisfies Record<string, RouteDetail>
