import type { DefaultFiltersPayload } from '@/core/constants/global.type'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, reactive, watch } from 'vue'
import { countryQueryKeys } from '../services/countries-query-keys'
import {
  createCountry,
  deleteCountry,
  fetchCountryById,
  fetchFiltersCountries,
  updateCountry,
} from '../services/countries-service'
import type { CountryRequest, CountryUpdatePayload } from '../services/countries-type'

export function useCountryFiltersQuery(enabled: boolean = true) {
  const queryClient = useQueryClient()
  const initialFilters: DefaultFiltersPayload = {
    q: undefined,
    page: 1,
    limit: 100,
  }

  const filters = reactive<DefaultFiltersPayload>({
    ...initialFilters,
  })

  const invalidateQuery = () => {
    queryClient.invalidateQueries({
      queryKey: countryQueryKeys.countriesFilters({
        ...filters,
      }),
    })
  }

  const query = useQuery({
    enabled: enabled,
    queryKey: computed(() =>
      countryQueryKeys.countriesFilters({
        ...filters,
      }),
    ),
    queryFn: () => fetchFiltersCountries(filters),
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

// export function useFetchAllCountriesQuery() {
//   const filters = reactive({
//     page: 1,
//   })

//   const query = useQuery({
//     enabled: false,
//     queryKey: computed(() => countryQueryKeys.countries),

//     queryFn: () => fetchCountries(filters.page),
//   })

//   return {
//     ...query,
//     filters,
//   }
// }

export function useCountryQuery(id: string) {
  return useQuery({
    queryKey: computed(() => countryQueryKeys.countries),
    queryFn: () => fetchCountryById({ id }),
    enabled: false,
  })
}

export function useCreateCountryMutation() {
  const { invalidateQuery } = useCountryFiltersQuery()
  return useMutation({
    mutationFn: (values: CountryRequest) => createCountry({ data: values }),

    onSuccess: () => {
      console.log('create country successfully')

      invalidateQuery()
    },
  })
}

export function useUpdateCountryMutation(id: string) {
  const { invalidateQuery } = useCountryFiltersQuery()
  return useMutation({
    mutationFn: (payload: CountryUpdatePayload) => updateCountry({ id, data: payload }),

    onSuccess: () => {
      console.log('update country successfully')

      invalidateQuery()
    },
  })
}

export function useDeleteCountryMutation(id: string) {
  const { invalidateQuery } = useCountryFiltersQuery()
  return useMutation({
    mutationFn: () => deleteCountry({ id }),

    onSuccess: () => {
      console.log('delete country successfully')

      invalidateQuery()
    },
  })
}
