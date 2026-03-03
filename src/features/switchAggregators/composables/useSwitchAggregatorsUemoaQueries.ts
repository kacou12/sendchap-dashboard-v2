import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import type { Ref } from 'vue'
import { switchAggregatorsQueryKeys } from '../services/switch-aggregators-query-keys'
import { getCountryAggregators, saveCountryAggregators } from '../services/switch-aggregators-service'
import type { SaveCountryAggregatorsRequest } from '../services/switch-aggregators-type'

export function useCountryAggregatorsQuery(countryCode: Ref<string>, enabled?: Ref<boolean>) {
  return useQuery({
    queryKey: switchAggregatorsQueryKeys.byCountry(countryCode.value),
    queryFn: () => getCountryAggregators(countryCode.value),
    enabled: enabled?.value ?? true,
  })
}

export function useSaveCountryAggregatorsMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: SaveCountryAggregatorsRequest) => saveCountryAggregators(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: switchAggregatorsQueryKeys.byCountry(variables.countryCode),
      })
    },
  })
}
