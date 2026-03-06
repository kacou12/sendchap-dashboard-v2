import { Http } from '@/core/config/http'
import { aggregatorRatesMock, directOperatorRatesMock } from '../mocks/aggregator-rates.mock'
import { AggregatorRatesRouteApi } from './aggregator-rates-constants'
import type {
  AggregatorRate,
  DirectOperatorRate,
  UpdateAggregatorOperatorRatePayload,
  UpdateDirectOperatorRatePayload,
} from './aggregator-rates-type'

export async function fetchAggregatorRatesApi(): Promise<
  SuccessResponse<AggregatorRate[]> | undefined
> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve({ data: aggregatorRatesMock })
  }
  return await Http.get<SuccessResponse<AggregatorRate[]>>(AggregatorRatesRouteApi.aggregators)
}

export async function fetchDirectOperatorRatesApi(): Promise<
  SuccessResponse<DirectOperatorRate[]> | undefined
> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve({ data: directOperatorRatesMock })
  }
  return await Http.get<SuccessResponse<DirectOperatorRate[]>>(AggregatorRatesRouteApi.direct)
}

export async function updateAggregatorOperatorRateApi(
  aggregatorId: string,
  data: UpdateAggregatorOperatorRatePayload,
): Promise<SuccessResponse<AggregatorRate> | undefined> {
  return await Http.put<SuccessResponse<AggregatorRate>>(
    AggregatorRatesRouteApi.aggregatorUpdate(aggregatorId, data.operator_id),
    data,
  )
}

export async function updateDirectOperatorRateApi(
  id: string,
  data: UpdateDirectOperatorRatePayload,
): Promise<SuccessResponse<DirectOperatorRate> | undefined> {
  return await Http.put<SuccessResponse<DirectOperatorRate>>(
    AggregatorRatesRouteApi.directUpdate(id),
    data,
  )
}
