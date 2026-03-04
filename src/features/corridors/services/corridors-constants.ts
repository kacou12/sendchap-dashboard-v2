export const CorridorsRouteApi = {
  local: '/admin/api/v1/corridor/local',
  localUpdate: (id: string) => `/admin/api/v1/corridor/local/${id}`,
  uemoa: '/admin/api/v1/corridor/uemoa',
  uemoaUpdate: (id: string) => `/admin/api/v1/corridor/uemoa/${id}`,
  external: '/admin/api/v1/corridor/external',
  externalUpdate: (id: string) => `/admin/api/v1/corridor/external/${id}`,
} as const
