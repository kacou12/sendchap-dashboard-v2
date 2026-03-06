export const AggregatorRatesRouteApi = {
  aggregators: '/admin/api/v1/aggregator/rates',
  aggregatorUpdate: (id: string, operatorId: string) =>
    `/admin/api/v1/aggregator/rates/${id}/operator/${operatorId}`,
  direct: '/admin/api/v1/aggregator/direct',
  directUpdate: (id: string) => `/admin/api/v1/aggregator/direct/${id}`,
} as const
