import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { usersQueryKeys } from '@/features/usersManagement/services/user-query-keys'
import {
  fetchFiltersUsers,
  fetchUserById,
  fetchUsersStats,
  updateUser,
} from '@/features/usersManagement/services/user-service'
import type { UserUpdatePayload } from '@/features/usersManagement/services/user-type'
import { useUserFiltersStore } from '@/features/usersManagement/stores/useUserFiltersStore'
import { useUserWithoutOtpFiltersStore } from '@/shared/stores/useUserWithoutOtpFiltersStore'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, watch } from 'vue'

function useStores() {
  const { currentCountry: country } = storeToRefs(useCountryStore())
  const usersFilters = storeToRefs(useUserFiltersStore())
  const usersWithoutOtpFilters = storeToRefs(useUserWithoutOtpFiltersStore())
  return { country, usersFilters, usersWithoutOtpFilters }
}

export function useUsersFiltersQuery() {
  const { country, usersFilters } = useStores()
  const queryClient = useQueryClient()

  const createQueryParams = () => ({
    query: usersFilters.query?.value,
    active: usersFilters.active?.value,
    phone_verified: usersFilters.phone_verified?.value,
    country_id: country.value?.id,
    pagination: {
      limit: usersFilters.limit?.value,
      page: usersFilters.page?.value,
      order: usersFilters.order?.value,
      direction: usersFilters.direction?.value,
    },
    has_pin: usersFilters.has_pin?.value,
    profile_completed: usersFilters.profile_completed?.value,
  })

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: usersQueryKeys.userFilters({ ...createQueryParams() }),
    })
  }

  const query = useQuery({
    gcTime: 0,
    queryKey: computed(() => usersQueryKeys.userFilters({ ...createQueryParams() })),
    queryFn: () => fetchFiltersUsers({ ...createQueryParams() }),
  })

  watch(
    () => ({
      query: usersFilters.query?.value,
      active: usersFilters.active?.value,
      has_pin: usersFilters.has_pin?.value,
      profile_completed: usersFilters.profile_completed?.value,
      phone_verified: usersFilters.phone_verified?.value,
      // page: usersFilters.page?.value,
      limit: usersFilters.limit?.value,
      order: usersFilters.order?.value,
      direction: usersFilters.direction?.value,
      country_id: country.value?.id,
    }),
    () => {
      usersFilters.page.value = 1
      query.refetch()
    },
    { deep: true },
  )

  return {
    ...query,
    invalidateQuery,
  }
}

export function useUsersWithhoutOtpFiltersQuery() {
  const { country, usersWithoutOtpFilters } = useStores()
  const queryClient = useQueryClient()

  const createWithoutOtpQueryParams = () => ({
    query: usersWithoutOtpFilters.query?.value,
    active: usersWithoutOtpFilters.active?.value,
    phone_verified: usersWithoutOtpFilters.phone_verified?.value,
    country_id: country.value?.id,
    pagination: {
      limit: usersWithoutOtpFilters.limit?.value,
      page: usersWithoutOtpFilters.page?.value,
      order: usersWithoutOtpFilters.order?.value,
      direction: usersWithoutOtpFilters.direction?.value,
    },
    has_pin: usersWithoutOtpFilters.has_pin?.value,
    profile_completed: usersWithoutOtpFilters.profile_completed?.value,
  })

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: usersQueryKeys.userWithoutOtpFilters({ ...createWithoutOtpQueryParams() }),
    })
  }

  const query = useQuery({
    gcTime: 0,
    queryKey: computed(() =>
      usersQueryKeys.userWithoutOtpFilters({ ...createWithoutOtpQueryParams() }),
    ),
    queryFn: () => fetchFiltersUsers({ ...createWithoutOtpQueryParams() }),
  })
  // si les autres filtre a part la page change , on reset la page courante
  watch(
    () => ({
      query: usersWithoutOtpFilters.query?.value,
      active: usersWithoutOtpFilters.active?.value,
      has_pin: usersWithoutOtpFilters.has_pin?.value,
      profile_completed: usersWithoutOtpFilters.profile_completed?.value,
      phone_verified: usersWithoutOtpFilters.phone_verified?.value,
      // page: usersWithoutOtpFilters.page?.value,
      limit: usersWithoutOtpFilters.limit?.value,
      order: usersWithoutOtpFilters.order?.value,
      direction: usersWithoutOtpFilters.direction?.value,
      country_id: country.value?.id,
    }),
    () => {
      usersWithoutOtpFilters.page.value = 1
      query.refetch()
    },
    { deep: true },
  )

  return {
    ...query,
    invalidateQuery,
  }
}

export function useUsersStatsQuery(enabled: boolean = true) {
  const { country } = useStores()
  return useQuery({
    enabled: enabled,
    gcTime: 0,
    queryKey: computed(() => usersQueryKeys.userStats({ country_code: country.value!.iso_code })),
    queryFn: () => fetchUsersStats({ country_id: country.value!.id }),
  })
}

export function useUserQuery(id: string) {
  const { country } = useStores()
  return useQuery({
    queryKey: computed(() => usersQueryKeys.user({ id, country_id: country.value!.id })),
    queryFn: () => fetchUserById({ id }),
    enabled: false,
  })
}

export function useUpdateUserMutation(id: string) {
  const { country, usersFilters } = useStores()
  const queryClient = useQueryClient()

  const createQueryParams = () => ({
    query: usersFilters.query?.value,
    active: usersFilters.active?.value,
    phone_verified: usersFilters.phone_verified?.value,
    country_id: country.value?.id,
    pagination: {
      limit: usersFilters.limit?.value,
      page: usersFilters.page?.value,
      order: usersFilters.order?.value,
      direction: usersFilters.direction?.value,
    },
    has_pin: usersFilters.has_pin?.value,
    profile_completed: usersFilters.profile_completed?.value,
  })

  return useMutation({
    mutationFn: (payload: UserUpdatePayload) => updateUser({ id, data: payload }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: usersQueryKeys.userFilters(createQueryParams()),
      })

      console.log('user update successfully')
    },
  })
}
