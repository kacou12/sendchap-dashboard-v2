import type { RouteDetail } from '@/core/constants/app-route'

export const countriesUemoaAppRoutes = {
  COUNTRIES_UEMOA: {
    name: 'countries-uemoa',
    path: 'countries-uemoa',
    v1_object: '/admin/api/v1/country',
  },
} as const satisfies Record<string, RouteDetail>
