import type { RouteRecordRaw } from 'vue-router'
import { settingsUemoaAppRoutes } from './settings-uemoa-app.routes'

export const settingsUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: settingsUemoaAppRoutes.SETTINGS_UEMOA.path,
    name: settingsUemoaAppRoutes.SETTINGS_UEMOA.name,
    component: () => import('../views/SettingsUemoaView.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
