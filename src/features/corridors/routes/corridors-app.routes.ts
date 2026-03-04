import type { RouteDetail } from '@/core/constants/app-route'

export const corridorsAppRoutes = {
  CORRIDORS: {
    name: 'corridors',
    path: 'corridors',
    v1_object: '/admin/api/v1/corridor',
  },
} as const satisfies Record<string, RouteDetail>
