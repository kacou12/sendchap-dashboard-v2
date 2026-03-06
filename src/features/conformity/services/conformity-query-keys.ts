import type { AmlFiltersPayload, KycFiltersPayload } from './conformity-type'

export const conformityQueryKeys = {
  kycFilters: (filters: KycFiltersPayload) => [
    'conformityKyc',
    { page: filters.pagination.page },
    { limit: filters.pagination.limit },
    { status: filters.status },
    { query: filters.query },
  ],
  amlFilters: (filters: AmlFiltersPayload) => [
    'conformityAml',
    { page: filters.pagination.page },
    { limit: filters.pagination.limit },
    { severity: filters.severity },
    { query: filters.query },
  ],
}
