import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, reactive, watch } from 'vue'
import { countriesUemoaQueryKeys } from '../services/countries-uemoa-query-keys'
import {
  createCountryUemoa,
  deleteCountryUemoa,
  fetchCountriesUemoa,
  updateCountryUemoa,
} from '../services/countries-uemoa-service'
import type {
  CountriesUemoaFilters,
  CountryUemoaCreatePayload,
  CountryUemoaUpdatePayload,
} from '../services/countries-uemoa-type'

export function useCountriesUemoaQuery(enabled: boolean = true) {
  const queryClient = useQueryClient()

  const filters = reactive<CountriesUemoaFilters>({
    q: undefined,
    page: 1,
    limit: 20,
    status: undefined,
    operator: undefined,
    phonenumber_length: undefined,
  })

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: countriesUemoaQueryKeys.all })
  }

  const query = useQuery({
    enabled,
    queryKey: computed(() => countriesUemoaQueryKeys.filters({ ...filters })),
    queryFn: () => fetchCountriesUemoa({ ...filters }),
  })

  watch(
    () => ({
      q: filters.q,
      status: filters.status,
      operator: filters.operator,
      phonenumber_length: filters.phonenumber_length,
    }),
    () => { filters.page = 1 },
    { deep: true },
  )

  const nextPage = () => { filters.page += 1 }
  const prevPage = () => { filters.page -= 1 }
  const goToPage = (page: number) => { filters.page = page }

  return { ...query, filters, invalidate, nextPage, prevPage, goToPage }
}

export function useCreateCountryUemoaMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CountryUemoaCreatePayload) => createCountryUemoa(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: countriesUemoaQueryKeys.all }),
  })
}

export function useUpdateCountryUemoaMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CountryUemoaUpdatePayload }) =>
      updateCountryUemoa(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: countriesUemoaQueryKeys.all }),
  })
}

export function useDeleteCountryUemoaMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteCountryUemoa(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: countriesUemoaQueryKeys.all }),
  })
}
