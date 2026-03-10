import type { RouteDetail } from '@/core/constants/app-route'
import { RepartitionUemoaRouteApi } from '../services/repartition-uemoa-constants'

export const repartitionUemoaAppRoutes = {
  REPARTITION_UEMOA: {
    name: 'repartition-uemoa',
    path: 'repartition-uemoa',
    v1_object: RepartitionUemoaRouteApi.default,
  },
} as const satisfies Record<string, RouteDetail>
