import type { CountryRequest, CountryResponse, CountryUpdatePayload } from './countries-type'
import { Http } from '@/core/config/http'
import { CountriesRouteApi } from './countries-constants'
import { countriesMockResponse } from '../mocks/country.mock.reponse'
import type { DefaultFiltersPayload } from '@/core/constants/global.type'

export async function fetchFiltersCountriesApi({
  payload,
}: {
  payload: DefaultFiltersPayload
}): Promise<SuccessResponse<PaginationResponse<CountryResponse>> | undefined> {
  // Mode MOCK pour le développement
  if (import.meta.env.VITE_MOCK_API == 'true') {
    return Promise.resolve(countriesMockResponse)
  }

  // Mode NORMAL - Appel API réel
  const result = await Http.get<SuccessResponse<PaginationResponse<CountryResponse>>>(
    CountriesRouteApi.default,
    payload,
  )

  return result
}

export async function fetchCountryByIdApi({
  id,
}: {
  id: string
}): Promise<SuccessResponse<CountryResponse> | undefined> {
  return await Http.get<SuccessResponse<CountryResponse>>(`${CountriesRouteApi.default}/${id}`)
}

export async function updateCountryApi({
  id,
  data,
}: {
  id: string
  data: CountryUpdatePayload
}): Promise<SuccessResponse<any> | undefined> {
  return await Http.put<SuccessResponse<any>>(`${CountriesRouteApi.default}/${id}`, data)
}

export async function createCountryApi(
  data: CountryRequest,
): Promise<SuccessResponse<CountryResponse> | undefined> {
  const result = await Http.post<SuccessResponse<CountryResponse>>(
    CountriesRouteApi.default,
    data,
    {
      // headers: {
      //   'Device-Id': getDeviceId(),
      // },
    },
  )

  return result
}

export async function deleteCountryApi({
  id,
}: {
  id: string
}): Promise<SuccessResponse<any> | undefined> {
  return await Http.delete<SuccessResponse<any>>(`${CountriesRouteApi.default}/${id}`)
}
