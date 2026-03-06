import { useToast } from 'vue-toastification'
import {
  fetchAggregatorRatesApi,
  fetchDirectOperatorRatesApi,
  updateAggregatorOperatorRateApi,
  updateDirectOperatorRateApi,
} from './aggregator-rates-api'
import type {
  UpdateAggregatorOperatorRatePayload,
  UpdateDirectOperatorRatePayload,
} from './aggregator-rates-type'

export async function fetchAggregatorRates() {
  const res = await fetchAggregatorRatesApi()
  return res?.data
}

export async function fetchDirectOperatorRates() {
  const res = await fetchDirectOperatorRatesApi()
  return res?.data
}

export async function updateAggregatorOperatorRate(
  aggregatorId: string,
  data: UpdateAggregatorOperatorRatePayload,
) {
  const toast = useToast()
  const res = await updateAggregatorOperatorRateApi(aggregatorId, data)
  toast.success('Frais mis à jour avec succès')
  return res?.data
}

export async function updateDirectOperatorRate(
  id: string,
  data: UpdateDirectOperatorRatePayload,
) {
  const toast = useToast()
  const res = await updateDirectOperatorRateApi(id, data)
  toast.success('Frais mis à jour avec succès')
  return res?.data
}
