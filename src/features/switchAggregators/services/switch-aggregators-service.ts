import { useToast } from 'vue-toastification'
import { getCountryAggregatorsApi, saveCountryAggregatorsApi } from './switch-aggregators-api'
import type { SaveCountryAggregatorsRequest } from './switch-aggregators-type'

export async function getCountryAggregators(countryCode: string) {
  const res = await getCountryAggregatorsApi(countryCode)
  return res?.data
}

export async function saveCountryAggregators(payload: SaveCountryAggregatorsRequest) {
  const toast = useToast()
  const res = await saveCountryAggregatorsApi(payload)
  toast.success('Configuration sauvegardée avec succès')
  return res?.data
}
