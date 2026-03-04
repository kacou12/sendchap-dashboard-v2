export interface UemoaOperator {
  id: string
  name: string
  logo?: string
  color: string
  active: boolean
}

export interface CountryUemoaResponse {
  id: string
  x_id: string
  name: string
  code: string
  iso_code: string
  phonenumber_length: number
  flag?: string
  capitale?: string
  devise?: string
  devise_name?: string
  active: boolean
  operators: UemoaOperator[]
  remittance_enabled: boolean
}

export interface CountryUemoaUpdatePayload {
  name?: string
  code?: string
  iso_code?: string
  phonenumber_length?: number
  flag?: string
  capitale?: string
  devise?: string
  devise_name?: string
  active?: boolean
  operator_ids?: string[]
}

export interface CountryUemoaCreatePayload {
  name: string
  code: string
  iso_code: string
  phonenumber_length: number
  flag?: string
  capitale?: string
  devise?: string
  devise_name?: string
  operator_ids?: string[]
}

export interface CountriesUemoaFilters {
  q?: string
  page: number
  limit: number
  status?: 'active' | 'inactive'
  operator?: string
  phonenumber_length?: number
}
