export const CountriesUemoaRouteApi = {
  default: '/admin/api/v1/country',
  getOne: (id: string) => `/admin/api/v1/country/${id}`,
  filter: '/admin/api/v1/country',
} as const
