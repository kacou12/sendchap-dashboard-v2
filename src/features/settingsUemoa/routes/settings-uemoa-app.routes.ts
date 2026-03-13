import type { RouteDetail } from '@/core/constants/app-route'
import { SettingsUemoaRouteApi } from '../services/settings-uemoa-constants'

export const settingsUemoaAppRoutes = {
  SETTINGS_UEMOA: {
    name: 'settings-uemoa',
    path: 'settings-uemoa',
    v1_object: SettingsUemoaRouteApi.default,
  },
} as const satisfies Record<string, RouteDetail>
