export const ProviderRouteApi = {
  default: '/admin/api/v1/provider',
  getOne: (id: string) => `/admin/api/v1/provider/${id}`,
  getOneName: '/admin/api/v1/provider/*',
}

export const ProviderServiceAvailibilityRouteApi = {
  default: '/admin/api/v1/service-availability',
  getOne: (id: string) => `/admin/api/v1/service-availability/${id}`,
  getOneName: '/admin/api/v1/service-availability/*',
}
