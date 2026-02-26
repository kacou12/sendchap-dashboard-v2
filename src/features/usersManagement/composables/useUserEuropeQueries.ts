import type { UserFiltersPayload } from '@/core/constants/global.type'
import { usersEuropeQueryKeys } from '@/features/usersManagement/services/europe/user-europe-query-keys'
import { fetchFiltersUsersEurope } from '@/features/usersManagement/services/europe/user-europe-service'
import { useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, watch } from 'vue'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useUserEuropeFiltersStore } from '@/features/usersManagement/stores/useUserEuropeFiltersStore'

const { currentCountry: country } = storeToRefs(useCountryStore())
const useUsersEuropeFilters = storeToRefs(useUserEuropeFiltersStore())

const createQueryParams = (): UserFiltersPayload & { country_filter?: string } => ({
  query: useUsersEuropeFilters.query?.value,
  active: useUsersEuropeFilters.active?.value,
  phone_verified: useUsersEuropeFilters.phone_verified?.value,
  // country_id: country.value.id,
  country_id: '',
  pagination: {
    limit: useUsersEuropeFilters.limit?.value,
    page: useUsersEuropeFilters.page?.value,
    order: useUsersEuropeFilters.order?.value,
    direction: useUsersEuropeFilters.direction?.value,
  },
  has_pin: useUsersEuropeFilters.has_pin?.value,
  profile_completed: useUsersEuropeFilters.profile_completed?.value,
  country_filter: useUsersEuropeFilters.country_filter?.value,
})

export function useUserEuropeFiltersQuery() {
  const queryClient = useQueryClient()

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: usersEuropeQueryKeys.userRemittanceFilters({ ...createQueryParams() }),
    })
  }

  const query = useQuery({
    gcTime: 0,
    queryKey: computed(() =>
      usersEuropeQueryKeys.userRemittanceFilters({ ...createQueryParams() }),
    ),
    queryFn: () => fetchFiltersUsersEurope({ ...createQueryParams() }),
  })

  watch(
    () => ({
      query: useUsersEuropeFilters.query?.value,
      active: useUsersEuropeFilters.active?.value,
      has_pin: useUsersEuropeFilters.has_pin?.value,
      profile_completed: useUsersEuropeFilters.profile_completed?.value,
      phone_verified: useUsersEuropeFilters.phone_verified?.value,
      limit: useUsersEuropeFilters.limit?.value,
      order: useUsersEuropeFilters.order?.value,
      direction: useUsersEuropeFilters.direction?.value,
      country_id: country.value?.id,
      country_filter: useUsersEuropeFilters.country_filter?.value,
    }),
    () => {
      useUsersEuropeFilters.page.value = 1
      query.refetch()
    },
    { deep: true },
  )

  return {
    ...query,
    invalidateQuery,
  }
}
