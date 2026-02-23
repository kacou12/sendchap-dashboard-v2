import type { UserFiltersPayload } from '@/core/constants/global.type'

export const usersRemittanceQueryKeys = {
  userRemittanceFilters: (payload: UserFiltersPayload & { country_filter?: string }) => [
    'usersRemittanceFilters',
    { page: payload.pagination.page },
    { query: payload.query },
    { active: payload.active },
    { order: payload.pagination.order },
    { direction: payload.pagination.direction },
    { country: payload.country_id },
    { profile_completed: payload.profile_completed },
    { phone_verified: payload.phone_verified },
    { country_filter: payload.country_filter },
  ],
}
