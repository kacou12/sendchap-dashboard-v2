import { Http } from '@/core/config/http'
import { horsUemoaDestinationsMock } from '../mocks/hors-uemoa.mock'
import { HorsUemoaRouteApi } from './hors-uemoa-constants'
import type {
  HorsUemoaDestination,
  CreateHorsUemoaDestinationPayload,
  UpdateHorsUemoaDestinationPayload,
} from './hors-uemoa-type'

export async function fetchHorsUemoaDestinationsApi(): Promise<
  SuccessResponse<HorsUemoaDestination[]> | undefined
> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve({ data: horsUemoaDestinationsMock })
  }
  return await Http.get<SuccessResponse<HorsUemoaDestination[]>>(HorsUemoaRouteApi.destinations)
}

export async function createHorsUemoaDestinationApi(
  data: CreateHorsUemoaDestinationPayload,
): Promise<SuccessResponse<HorsUemoaDestination> | undefined> {
  return await Http.post<SuccessResponse<HorsUemoaDestination>>(
    HorsUemoaRouteApi.destinationCreate,
    data,
  )
}

export async function updateHorsUemoaDestinationApi(
  id: string,
  data: UpdateHorsUemoaDestinationPayload,
): Promise<SuccessResponse<HorsUemoaDestination> | undefined> {
  return await Http.put<SuccessResponse<HorsUemoaDestination>>(
    HorsUemoaRouteApi.destinationUpdate(id),
    data,
  )
}

export async function deleteHorsUemoaDestinationApi(
  id: string,
): Promise<SuccessResponse<void> | undefined> {
  return await Http.delete<SuccessResponse<void>>(HorsUemoaRouteApi.destinationDelete(id))
}
