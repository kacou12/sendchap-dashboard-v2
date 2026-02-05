import { adminsQueryKeys } from '@/features/admins/services/admins-query-keys'
import {
  createAdmin,
  fetchFiltersAdmins,
  fetchOneAdmin,
  updateAdmin,
} from '@/features/admins/services/admins-service'
import type { DefaultFiltersPayloadV2 } from '@/core/constants/global.type'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, reactive, watch } from 'vue'
import type { AdminRequest, AdminUpdatePayload } from '@/features/admins/services/admins-type'

export function useAdminsFiltersQuery() {
  const { currentCountry: country } = storeToRefs(useCountryStore())
  const queryClient = useQueryClient()
  // const queryClient = VueQueryPlugin
  const initialFilters: DefaultFiltersPayloadV2 = {
    query: undefined,
    pagination: {
      page: 1,
      limit: 10,
      direction: 'asc',
      order: 'created_at',
    },
  }

  const filters = reactive<DefaultFiltersPayloadV2>({
    ...initialFilters,
  })

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: adminsQueryKeys.adminFilters({
        ...filters,
        //  country: country.value?.id
      }),
    })
  }

  const query = useQuery({
    queryKey: computed(() =>
      adminsQueryKeys.adminFilters({
        ...filters,

        // country: country.value?.id,
      }),
    ),

    queryFn: () =>
      fetchFiltersAdmins({
        ...filters,
        // country: country.value?.id,
      }),
  })
  // si les autres filtre a part la page change , on reset la page courante
  watch(
    () => ({
      query: filters.query,
      country: country.value?.id,
    }),
    () => {
      filters.pagination.page = 1
      query.refetch()
    },
    { deep: true },
  )

  return {
    ...query,
    filters,
    invalidateQuery,
  }
}

export function useAdminQuery(id: string) {
  const { currentCountry: country } = storeToRefs(useCountryStore())
  return useQuery({
    queryKey: computed(() => adminsQueryKeys.admin({ id, country: country.value?.id ?? '' })),
    queryFn: () => fetchOneAdmin({ id }),
    enabled: false,
  })
}

export function useCreateAdminMutation() {
  const { invalidateQuery } = useAdminsFiltersQuery()
  return useMutation({
    mutationFn: (values: AdminRequest) => createAdmin(values),

    onSuccess: () => {
      console.log('create admin successfully')

      invalidateQuery()
    },
  })
}
export function useUpdateAdminMutation(id: string) {
  const { invalidateQuery } = useAdminsFiltersQuery()
  return useMutation({
    mutationFn: (payload: AdminUpdatePayload) => updateAdmin({ id, data: payload }),

    onSuccess: () => {
      console.log('create admin successfully')

      invalidateQuery()
    },
  })
}
