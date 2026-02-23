import type { UserFiltersPayload } from '@/core/constants/global.type'

export const usersQueryKeys = {
  user: ({ id, country_id }: { id: string; country_id: string }) => [
    'user',
    { id },
    { country_id },
  ],
  userStats: ({ country_code }: { country_code: string }) => ['userStats', { country_code }],
  userPagination: (page: number) => ['userPagination', { page }],
  userFilters: (payload: UserFiltersPayload) => [
    'usersFilters',
    { page: payload.pagination.page },
    { query: payload.query },
    { active: payload.active },
    { order: payload.pagination.order }, //sort_by
    { direction: payload.pagination.direction }, //sort_order asc ou desc
    { country: payload.country_id },
    { profile_completed: payload.profile_completed },
    { phone_verified: payload.phone_verified },
  ],
  userWithoutOtpFilters: (payload: UserFiltersPayload) => [
    'usersWithoutOtpFilters',

    // { page: payload.page },
    // { q: payload.q },
    // // {country: payload.country},
    // { sort_by: payload.sort_by }, //order
    // { active: payload.active },
    // { sort_order: payload.sort_order }, //direction
    // { name_filter: payload.name_filter },
    // { phone_verified: payload.phone_verified },

    { query: payload.query },
    { active: payload.active },
    { page: payload.pagination.page },
    { order: payload.pagination.order }, //sort_by
    { direction: payload.pagination.direction }, //sort_order asc ou desc
    // {country: payload.country},
    { profile_completed: payload.profile_completed },
    { phone_verified: payload.phone_verified },
  ],
}
