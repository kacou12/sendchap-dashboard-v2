import { Http } from '@/core/config/http'
import { SwitchAggregatorsRouteApi } from './switch-aggregators-constants'
import type {
  GetCountryAggregatorsResponse,
  SaveCountryAggregatorsRequest,
  SaveCountryAggregatorsResponse,
} from './switch-aggregators-type'

export async function getCountryAggregatorsApi(countryCode: string) {
  return await Http.get<SuccessResponse<GetCountryAggregatorsResponse>>(
    SwitchAggregatorsRouteApi.getByCountry(countryCode),
  )
}

export async function saveCountryAggregatorsApi(data: SaveCountryAggregatorsRequest) {
  return await Http.put<SuccessResponse<SaveCountryAggregatorsResponse>>(
    SwitchAggregatorsRouteApi.save(data.countryCode),
    data,
  )
}
