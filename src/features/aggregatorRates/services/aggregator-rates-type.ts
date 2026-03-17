export type RateStatus = 'active' | 'inactive'

export interface RateOperator {
  id: string
  name: string
  color: string
  logo?: string
  country_code?: string
  collect_percent: number
  collect_fixed: number
  transfer_percent: number
  transfer_fixed: number
}

export interface AggregatorRate {
  id: string
  name: string
  logo?: string
  color: string
  collect_percent: number
  collect_fixed: number
  transfer_percent: number
  transfer_fixed: number
  status: RateStatus
  operators: RateOperator[]
}

export interface DirectOperatorRate {
  id: string
  name: string
  logo?: string
  color: string
  country: {
    id: string
    name: string
    iso_code: string
    flag?: string
  }
  collect_percent: number
  collect_fixed: number
  transfer_percent: number
  transfer_fixed: number
  status: RateStatus
}

export interface UpdateAggregatorOperatorRatePayload {
  operator_id: string
  collect_percent: number
  collect_fixed: number
  transfer_percent: number
  transfer_fixed: number
}

export interface UpdateDirectOperatorRatePayload {
  collect_percent: number
  collect_fixed: number
  transfer_percent: number
  transfer_fixed: number
}
