export const SwitchAggregatorsRouteApi = {
  default: '/admin/api/v1/aggregator-switch',
  getByCountry: (countryCode: string) => `/admin/api/v1/aggregator-switch/${countryCode}`,
  save: (countryCode: string) => `/admin/api/v1/aggregator-switch/${countryCode}`,
} as const
