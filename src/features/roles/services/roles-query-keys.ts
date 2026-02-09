import type { DefaultFiltersRequest } from '@/core/constants/global.type'

export const rolesQueryKeys = {
  // admins: (country: string) => ['admins', country],
  rolesFilters: (payload: DefaultFiltersRequest) => [
    'rolesFilters',
    { page: payload.page },
    { q: payload.q },
    { country_id: payload.country_id },
  ],
  role: ({ id }: { id: string }) => ['role', { id }],
}
