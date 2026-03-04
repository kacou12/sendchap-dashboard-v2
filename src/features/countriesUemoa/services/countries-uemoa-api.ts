import { Http } from '@/core/config/http'
import { countriesUemoaMockResponse } from '../mocks/countries-uemoa.mock'
import { CountriesUemoaRouteApi } from './countries-uemoa-constants'
import type {
  CountriesUemoaFilters,
  CountryUemoaCreatePayload,
  CountryUemoaResponse,
  CountryUemoaUpdatePayload,
} from './countries-uemoa-type'

export async function fetchCountriesUemoaApi(
  filters: CountriesUemoaFilters,
): Promise<SuccessResponse<PaginationResponse<CountryUemoaResponse>> | undefined> {
  if (import.meta.env.VITE_MOCK_API === 'true') {
    return Promise.resolve(countriesUemoaMockResponse)
  }
  return await Http.get<SuccessResponse<PaginationResponse<CountryUemoaResponse>>>(
    CountriesUemoaRouteApi.filter,
    { q: filters.q, page: filters.page, limit: filters.limit },
  )
}

export async function fetchCountryUemoaByIdApi(
  id: string,
): Promise<SuccessResponse<CountryUemoaResponse> | undefined> {
  return await Http.get<SuccessResponse<CountryUemoaResponse>>(
    CountriesUemoaRouteApi.getOne(id),
  )
}

export async function createCountryUemoaApi(
  data: CountryUemoaCreatePayload,
): Promise<SuccessResponse<CountryUemoaResponse> | undefined> {
  return await Http.post<SuccessResponse<CountryUemoaResponse>>(
    CountriesUemoaRouteApi.default,
    data,
  )
}

export async function updateCountryUemoaApi(
  id: string,
  data: CountryUemoaUpdatePayload,
): Promise<SuccessResponse<CountryUemoaResponse> | undefined> {
  return await Http.put<SuccessResponse<CountryUemoaResponse>>(
    CountriesUemoaRouteApi.getOne(id),
    data,
  )
}

export async function deleteCountryUemoaApi(
  id: string,
): Promise<SuccessResponse<any> | undefined> {
  return await Http.delete<SuccessResponse<any>>(CountriesUemoaRouteApi.getOne(id))
}
