import type { RouteDetail } from '@/core/constants/app-route'
import { ExportRoutesApi } from '../services/export-constants'

export const exportAppRoutes = {
  EXPORT: {
    name: 'export',
    path: 'export',
    v1_object: ExportRoutesApi.default,
  },
} as const satisfies Record<string, RouteDetail>
