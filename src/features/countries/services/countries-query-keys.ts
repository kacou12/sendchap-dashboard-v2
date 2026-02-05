import type { DefaultFiltersPayload } from '@/core/constants/global.type'

export const countryQueryKeys = {
  // admins: (country: string) => ['admins', country],
  countries: ['countries'],
  countriesFilters: (payload: DefaultFiltersPayload) => [
    'countries',
    { page: payload.page },
    { q: payload.q },
  ],
}
