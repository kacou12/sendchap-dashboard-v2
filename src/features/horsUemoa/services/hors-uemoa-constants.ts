export const HorsUemoaRouteApi = {
  destinations: '/admin/api/v1/hors-uemoa/destinations',
  destinationCreate: '/admin/api/v1/hors-uemoa/destinations',
  destinationUpdate: (id: string) => `/admin/api/v1/hors-uemoa/destinations/${id}`,
  destinationDelete: (id: string) => `/admin/api/v1/hors-uemoa/destinations/${id}`,
} as const
