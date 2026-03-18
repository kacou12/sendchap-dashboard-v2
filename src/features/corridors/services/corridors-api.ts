import { Http } from '@/core/config/http'
import {
  localFeesMock,
  uemoaCorridorsMock,
  externalCorridorsMock,
  countrySettingsMock,
} from '../mocks/corridors.mock'
import { CorridorsRouteApi } from './corridors-constants'
import type {
  CountrySetting,
  ExternalCorridorFee,
  LocalFee,
  UemoaCorridorFee,
  UpdateFeePayload,
  UpdateSettingPayload,
} from './corridors-type'

export async function fetchLocalFeesApi(): Promise<
  SuccessResponse<LocalFee[]> | undefined
> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve({ data: localFeesMock })
  }
  return await Http.get<SuccessResponse<LocalFee[]>>(CorridorsRouteApi.local)
}

export async function fetchUemoaCorridorsApi(): Promise<
  SuccessResponse<UemoaCorridorFee[]> | undefined
> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve({ data: uemoaCorridorsMock })
  }
  return await Http.get<SuccessResponse<UemoaCorridorFee[]>>(CorridorsRouteApi.uemoa)
}

export async function fetchExternalCorridorsApi(): Promise<
  SuccessResponse<ExternalCorridorFee[]> | undefined
> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve({ data: externalCorridorsMock })
  }
  return await Http.get<SuccessResponse<ExternalCorridorFee[]>>(CorridorsRouteApi.external)
}

export async function updateLocalFeeApi(
  id: string,
  data: UpdateFeePayload,
): Promise<SuccessResponse<LocalFee> | undefined> {
  return await Http.put<SuccessResponse<LocalFee>>(CorridorsRouteApi.localUpdate(id), data)
}

export async function updateUemoaCorridorApi(
  id: string,
  data: UpdateFeePayload,
): Promise<SuccessResponse<UemoaCorridorFee> | undefined> {
  return await Http.put<SuccessResponse<UemoaCorridorFee>>(
    CorridorsRouteApi.uemoaUpdate(id),
    data,
  )
}

export async function updateExternalCorridorApi(
  id: string,
  data: UpdateFeePayload,
): Promise<SuccessResponse<ExternalCorridorFee> | undefined> {
  return await Http.put<SuccessResponse<ExternalCorridorFee>>(
    CorridorsRouteApi.externalUpdate(id),
    data,
  )
}

export async function fetchCountrySettingsApi(): Promise<
  SuccessResponse<CountrySetting[]> | undefined
> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve({ data: countrySettingsMock })
  }
  return await Http.get<SuccessResponse<CountrySetting[]>>(CorridorsRouteApi.settings)
}

export async function updateCountrySettingApi(
  id: string,
  data: UpdateSettingPayload,
): Promise<SuccessResponse<CountrySetting> | undefined> {
  return await Http.put<SuccessResponse<CountrySetting>>(
    CorridorsRouteApi.settingsUpdate(id),
    data,
  )
}
