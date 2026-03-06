import { useToast } from 'vue-toastification'
import {
  fetchHorsUemoaDestinationsApi,
  createHorsUemoaDestinationApi,
  updateHorsUemoaDestinationApi,
  deleteHorsUemoaDestinationApi,
} from './hors-uemoa-api'
import type {
  CreateHorsUemoaDestinationPayload,
  UpdateHorsUemoaDestinationPayload,
} from './hors-uemoa-type'

export async function fetchHorsUemoaDestinations() {
  const res = await fetchHorsUemoaDestinationsApi()
  return res?.data
}

export async function createHorsUemoaDestination(data: CreateHorsUemoaDestinationPayload) {
  const toast = useToast()
  const res = await createHorsUemoaDestinationApi(data)
  toast.success('Destination ajoutée avec succès')
  return res?.data
}

export async function updateHorsUemoaDestination(
  id: string,
  data: UpdateHorsUemoaDestinationPayload,
) {
  const toast = useToast()
  const res = await updateHorsUemoaDestinationApi(id, data)
  toast.success('Destination mise à jour avec succès')
  return res?.data
}

export async function deleteHorsUemoaDestination(id: string) {
  const toast = useToast()
  await deleteHorsUemoaDestinationApi(id)
  toast.success('Destination supprimée avec succès')
}
