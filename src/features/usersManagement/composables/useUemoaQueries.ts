import type { UserFiltersPayload } from '@/core/constants/global.type'
import { usersUemoaQueryKeys } from '@/features/usersManagement/services/uemoa/user-uemoa-query-keys'
import { fetchFiltersUsersUemoa } from '@/features/usersManagement/services/uemoa/user-uemoa-service'
import { useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, watch } from 'vue'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useUserUemoaFiltersStore } from '@/features/usersManagement/stores/useUserUemoaFiltersStore'

const { currentCountry: country } = storeToRefs(useCountryStore())
const useUsersUemoaFilters = storeToRefs(useUserUemoaFiltersStore())

const createQueryParams = (): UserFiltersPayload & { country_filter?: string } => ({
  query: useUsersUemoaFilters.query?.value,
  active: useUsersUemoaFilters.active?.value,
  phone_verified: useUsersUemoaFilters.phone_verified?.value,
  country_id: '',
  pagination: {
    limit: useUsersUemoaFilters.limit?.value,
    page: useUsersUemoaFilters.page?.value,
    order: useUsersUemoaFilters.order?.value,
    direction: useUsersUemoaFilters.direction?.value,
  },
  has_pin: useUsersUemoaFilters.has_pin?.value,
  profile_completed: useUsersUemoaFilters.profile_completed?.value,
  country_filter: useUsersUemoaFilters.country_filter?.value,
})

export function useUemoaFiltersQuery() {
  const queryClient = useQueryClient()

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: usersUemoaQueryKeys.userUemoaFilters({ ...createQueryParams() }),
    })
  }

  const query = useQuery({
    gcTime: 0,
    queryKey: computed(() => usersUemoaQueryKeys.userUemoaFilters({ ...createQueryParams() })),
    queryFn: () => fetchFiltersUsersUemoa({ ...createQueryParams() }),
  })

  watch(
    () => ({
      query: useUsersUemoaFilters.query?.value,
      active: useUsersUemoaFilters.active?.value,
      has_pin: useUsersUemoaFilters.has_pin?.value,
      profile_completed: useUsersUemoaFilters.profile_completed?.value,
      phone_verified: useUsersUemoaFilters.phone_verified?.value,
      limit: useUsersUemoaFilters.limit?.value,
      order: useUsersUemoaFilters.order?.value,
      direction: useUsersUemoaFilters.direction?.value,
      country_id: country.value?.id,
      country_filter: useUsersUemoaFilters.country_filter?.value,
    }),
    () => {
      useUsersUemoaFilters.page.value = 1
      query.refetch()
    },
    { deep: true },
  )

  return {
    ...query,
    invalidateQuery,
  }
}
