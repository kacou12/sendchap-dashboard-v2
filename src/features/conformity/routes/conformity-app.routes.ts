import type { RouteDetail } from '@/core/constants/app-route'

export const conformityAppRoutes = {
  CONFORMITY: {
    name: 'conformity',
    path: 'conformity',
    v1_object: '/admin/api/v1/conformity',
  },
} as const satisfies Record<string, RouteDetail>
