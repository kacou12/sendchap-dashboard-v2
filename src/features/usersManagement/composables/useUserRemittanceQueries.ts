import type { UserFiltersPayload } from '@/core/constants/global.type'
import { usersRemittanceQueryKeys } from '@/features/usersManagement/services/user-remittance-query-keys'
import { fetchFiltersUsersRemittance } from '@/features/usersManagement/services/user-remittance-service'
import { useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, watch } from 'vue'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useUserRemittanceFiltersStore } from '@/features/usersManagement/stores/useUserRemittanceFiltersStore'

const { currentCountry: country } = storeToRefs(useCountryStore())
const useUsersRemittanceFilters = storeToRefs(useUserRemittanceFiltersStore())

const createQueryParams = (): UserFiltersPayload & { country_filter?: string } => ({
  query: useUsersRemittanceFilters.query?.value,
  active: useUsersRemittanceFilters.active?.value,
  phone_verified: useUsersRemittanceFilters.phone_verified?.value,
  country_id: country.value?.id,
  pagination: {
    limit: useUsersRemittanceFilters.limit?.value,
    page: useUsersRemittanceFilters.page?.value,
    order: useUsersRemittanceFilters.order?.value,
    direction: useUsersRemittanceFilters.direction?.value,
  },
  has_pin: useUsersRemittanceFilters.has_pin?.value,
  profile_completed: useUsersRemittanceFilters.profile_completed?.value,
  country_filter: useUsersRemittanceFilters.country_filter?.value,
})

export function useUserRemittanceFiltersQuery() {
  const queryClient = useQueryClient()

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: usersRemittanceQueryKeys.userRemittanceFilters({ ...createQueryParams() }),
    })
  }

  const query = useQuery({
    gcTime: 0,
    queryKey: computed(() =>
      usersRemittanceQueryKeys.userRemittanceFilters({ ...createQueryParams() }),
    ),
    queryFn: () => fetchFiltersUsersRemittance({ ...createQueryParams() }),
  })

  watch(
    () => ({
      query: useUsersRemittanceFilters.query?.value,
      active: useUsersRemittanceFilters.active?.value,
      has_pin: useUsersRemittanceFilters.has_pin?.value,
      profile_completed: useUsersRemittanceFilters.profile_completed?.value,
      phone_verified: useUsersRemittanceFilters.phone_verified?.value,
      limit: useUsersRemittanceFilters.limit?.value,
      order: useUsersRemittanceFilters.order?.value,
      direction: useUsersRemittanceFilters.direction?.value,
      country_id: country.value?.id,
      country_filter: useUsersRemittanceFilters.country_filter?.value,
    }),
    () => {
      useUsersRemittanceFilters.page.value = 1
      query.refetch()
    },
    { deep: true },
  )

  return {
    ...query,
    invalidateQuery,
  }
}
