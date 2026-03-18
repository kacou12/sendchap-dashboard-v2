export const CorridorsRouteApi = {
  local: '/admin/api/v1/corridor/local',
  localUpdate: (id: string) => `/admin/api/v1/corridor/local/${id}`,
  uemoa: '/admin/api/v1/corridor/uemoa',
  uemoaUpdate: (id: string) => `/admin/api/v1/corridor/uemoa/${id}`,
  external: '/admin/api/v1/corridor/external',
  externalUpdate: (id: string) => `/admin/api/v1/corridor/external/${id}`,
  settings: '/admin/api/v1/corridor/settings',
  settingsUpdate: (id: string) => `/admin/api/v1/corridor/settings/${id}`,
} as const
