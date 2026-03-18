export type CorridorStatus = 'active' | 'limited' | 'inactive'

export interface CorridorCountry {
  id: string
  name: string
  iso_code: string
  flag?: string
}

export interface CorridorOperator {
  id: string
  name: string
  color: string
  logo?: string
}

export interface LocalFee {
  id: string
  country: CorridorCountry
  operator: CorridorOperator
  fixed_fee: number
  variable_fee: number
  min_fee: number
  max_fee: number
  status: CorridorStatus
}

export interface UemoaCorridorFee {
  id: string
  from_country: CorridorCountry
  to_country: CorridorCountry
  fixed_fee: number
  variable_fee: number
  min_fee: number
  max_fee: number
  status: CorridorStatus
}

export interface ExternalCorridorFee {
  id: string
  from_country: CorridorCountry
  to_country: CorridorCountry
  zone: string
  fixed_fee: number
  variable_fee: number
  min_fee: number
  max_fee: number
  status: CorridorStatus
}

export type AnyFee = LocalFee | UemoaCorridorFee | ExternalCorridorFee
export type FeeType = 'local' | 'uemoa' | 'external'

export interface UpdateFeePayload {
  fixed_fee: number
  variable_fee: number
  min_fee: number
  max_fee: number
  status: CorridorStatus
}

export interface CountrySetting {
  id: string
  country: CorridorCountry
  fees_percent: number
  international_fees_percent: number
  daily_limit_unverified: number
  monthly_limit_unverified: number
  daily_limit_verified: number
  monthly_limit_verified: number
  gift_cards_available: boolean
}

export interface UpdateSettingPayload {
  fees_percent: number
  international_fees_percent: number
  daily_limit_unverified: number
  monthly_limit_unverified: number
  daily_limit_verified: number
  monthly_limit_verified: number
  gift_cards_available: boolean
}
