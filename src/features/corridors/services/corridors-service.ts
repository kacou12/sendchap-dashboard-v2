import { useToast } from 'vue-toastification'
import {
  fetchExternalCorridorsApi,
  fetchLocalFeesApi,
  fetchUemoaCorridorsApi,
  updateExternalCorridorApi,
  updateLocalFeeApi,
  updateUemoaCorridorApi,
} from './corridors-api'
import type { UpdateFeePayload } from './corridors-type'

export async function fetchLocalFees() {
  const res = await fetchLocalFeesApi()
  return res?.data
}

export async function fetchUemoaCorridors() {
  const res = await fetchUemoaCorridorsApi()
  return res?.data
}

export async function fetchExternalCorridors() {
  const res = await fetchExternalCorridorsApi()
  return res?.data
}

export async function updateLocalFee(id: string, data: UpdateFeePayload) {
  const toast = useToast()
  const res = await updateLocalFeeApi(id, data)
  toast.success('Frais mis à jour avec succès')
  return res?.data
}

export async function updateUemoaCorridor(id: string, data: UpdateFeePayload) {
  const toast = useToast()
  const res = await updateUemoaCorridorApi(id, data)
  toast.success('Corridor mis à jour avec succès')
  return res?.data
}

export async function updateExternalCorridor(id: string, data: UpdateFeePayload) {
  const toast = useToast()
  const res = await updateExternalCorridorApi(id, data)
  toast.success('Corridor mis à jour avec succès')
  return res?.data
}
