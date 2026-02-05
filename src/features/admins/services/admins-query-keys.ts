import type { DefaultFiltersPayloadV2, DefaultFiltersRequest } from '@/core/constants/global.type'

export const adminsQueryKeys = {
  // admins: (country: string) => ['admins', country],
  admin: ({ id, country }: { id: string; country: string }) => ['admin', { id }, { country }],
  adminPagination: (page: number) => ['adminPagination', { page }],
  adminFilters: (payload: DefaultFiltersPayloadV2) => [
    'adminFilters',
    { page: payload.pagination.page },
    { q: payload.query },
    { country_id: payload.country_id },
    { start_date: payload.pagination.start_date },
    { end_date: payload.pagination.end_date },
    { limit: payload.pagination.limit },
    { direction: payload.pagination.direction },
    { order: payload.pagination.order },
  ],
  rolesFilters: (payload: DefaultFiltersRequest) => [
    'rolesFilters',
    { page: payload.page },
    { q: payload.q },
    { country_id: payload.country_id },
  ],
  role: ({ id }: { id: string }) => ['role', { id }],
}
