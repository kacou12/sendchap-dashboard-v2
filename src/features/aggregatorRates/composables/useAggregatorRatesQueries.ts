import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { aggregatorRatesQueryKeys } from '../services/aggregator-rates-query-keys'
import {
  fetchAggregatorRates,
  fetchDirectOperatorRates,
  updateAggregatorOperatorRate,
  updateDirectOperatorRate,
} from '../services/aggregator-rates-service'
import type {
  UpdateAggregatorOperatorRatePayload,
  UpdateDirectOperatorRatePayload,
} from '../services/aggregator-rates-type'

export function useAggregatorRatesQuery() {
  return useQuery({
    queryKey: aggregatorRatesQueryKeys.aggregators(),
    queryFn: fetchAggregatorRates,
  })
}

export function useDirectOperatorRatesQuery() {
  return useQuery({
    queryKey: aggregatorRatesQueryKeys.direct(),
    queryFn: fetchDirectOperatorRates,
  })
}

export function useUpdateAggregatorOperatorRateMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      aggregatorId,
      data,
    }: {
      aggregatorId: string
      data: UpdateAggregatorOperatorRatePayload
    }) => updateAggregatorOperatorRate(aggregatorId, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: aggregatorRatesQueryKeys.aggregators() }),
  })
}

export function useUpdateDirectOperatorRateMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateDirectOperatorRatePayload }) =>
      updateDirectOperatorRate(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: aggregatorRatesQueryKeys.direct() }),
  })
}
