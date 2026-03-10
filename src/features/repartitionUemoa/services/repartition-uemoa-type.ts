export type RepartitionUemoaStats = {
  total_collect: number
  total_transfer: number
  total_transactions: number
}

export type RepartitionUemoaOperator = {
  operator_name: string
  operator_code: string
  operator_color: string
  collect_amount: number
  transfer_amount: number
  transaction_count: number
  evolution: number
}

export type RepartitionUemoaCountry = {
  country_code: string
  country_name: string
  collect_amount: number
  transfer_amount: number
  transaction_count: number
  operators: RepartitionUemoaOperator[]
}

export type RepartitionUemoaVolumeOperator = {
  code: string
  name: string
  color: string
  total: string
  data: number[]
}

export type RepartitionUemoaVolumeData = {
  labels: string[]
  operators: RepartitionUemoaVolumeOperator[]
}

export type RepartitionUemoaCountryBreakdown = {
  country_code: string
  country_name: string
  percentage: number
  transaction_count: number
  collect_amount: number
  transfer_amount: number
}

export type RepartitionUemoaOperatorSummary = {
  operator_name: string
  operator_code: string
  operator_color: string
  total_collect: number
  total_transfer: number
  country_breakdown: RepartitionUemoaCountryBreakdown[]
}
