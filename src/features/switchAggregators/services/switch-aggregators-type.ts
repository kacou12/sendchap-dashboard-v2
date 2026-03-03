import type { OperatorConfig } from '../types'

export interface GetCountryAggregatorsResponse {
  countryCode: string
  operators: OperatorConfig[]
}

export interface SaveCountryAggregatorsRequest {
  countryCode: string
  operators: OperatorConfig[]
}

export interface SaveCountryAggregatorsResponse {
  success: boolean
  message: string
}
