import type { DefaultFiltersRequest } from '@/core/constants/global.type'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, reactive, watch } from 'vue'

import {
  addNewPermissionsToRole,
  createRoleAdmin,
  deleteOnePermissionAdmin,
  fetchRoleById,
  fetchRoles,
  updateRoleAdmin,
} from '@/features/admins/services/admins-service'

import { adminsQueryKeys } from '@/features/admins/services/admins-query-keys'
import type {
  AdminRoleRequest,
  AdminRoleUpdatePayload,
  PermissionRequest,
} from '@/features/admins/services/admins-type'
import type { AdminPolicyPayload } from '@/features/auth/services/auth-type'

export function useRoleFiltersQuery(_: boolean = true) {
  const { currentCountry: country } = storeToRefs(useCountryStore())

  const queryClient = useQueryClient()
  const initialFilters: DefaultFiltersRequest = {
    q: undefined,
    country_id: country.value?.id,
    page: 1,
  }

  const filters = reactive<DefaultFiltersRequest>({
    ...initialFilters,
  })

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: adminsQueryKeys.rolesFilters({
        ...filters,
      }),
    })
  }

  const query = useQuery({
    queryKey: computed(() =>
      adminsQueryKeys.rolesFilters({
        ...filters,
      }),
    ),

    queryFn: () => fetchRoles(filters.page),
    // enabled: enabled,
  })
  // si les autres filtre a part la page change , on reset la page courante
  watch(
    () => ({
      q: filters.q,
    }),
    () => {
      filters.page = 1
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

export function useRoleQuery(id: string) {
  return useQuery({
    queryKey: computed(() => adminsQueryKeys.role({ id })),
    queryFn: () => fetchRoleById(id),
    // enabled: false,
  })
}

export function useCreateRoleMutation() {
  const { invalidateQuery } = useRoleFiltersQuery()
  return useMutation({
    mutationFn: (values: AdminRoleRequest) => createRoleAdmin(values),

    onSuccess: () => {
      console.log('create role successfully')

      invalidateQuery()
    },
  })
}

export function useUpdateRoleMutation() {
  const { invalidateQuery } = useRoleFiltersQuery()
  return useMutation({
    mutationFn: (payload: AdminRoleUpdatePayload) => updateRoleAdmin(payload),

    onSuccess: () => {
      console.log('update role successfully')

      invalidateQuery()
    },
  })
}

export function useAddNewPermissionsToRoleMutation(id: string) {
  const { invalidateQuery } = useRoleFiltersQuery()
  return useMutation({
    mutationFn: (payload: PermissionRequest[]) => addNewPermissionsToRole(id, payload),

    onSuccess: () => {
      console.log('update role successfully')

      invalidateQuery()
    },
  })
}

export function useDeleteRoleMutation() {
  const { invalidateQuery } = useRoleFiltersQuery()
  return useMutation({
    mutationFn: (payload: AdminPolicyPayload) => deleteOnePermissionAdmin(payload),

    onSuccess: () => {
      console.log('delete role successfully')

      invalidateQuery()
    },
  })
}
export function useDeleteOnePermissionMutation() {
  const { invalidateQuery } = useRoleFiltersQuery()
  return useMutation({
    mutationFn: (payload: AdminPolicyPayload) => deleteOnePermissionAdmin(payload),

    onSuccess: () => {
      console.log('delete role successfully')

      invalidateQuery()
    },
  })
}
