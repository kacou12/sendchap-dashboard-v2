export type OverviewUemoaCountryStats = {
  country_code: string
  country_name: string
  collect_amount: number
  transfer_amount: number
  transaction_count: number
  evolution: number
}

export type OverviewUemoaOperatorStats = {
  operator_name: string
  operator_code: string
  operator_color: string
  volume_percentage: number
  transaction_count: number
  collect_amount: number
  transfer_amount: number
}

export type OverviewUemoaCountryDetail = {
  country_code: string
  country_name: string
  total_collect: number
  total_transfer: number
  operators: OverviewUemoaOperatorStats[]
}

export type OverviewUemoaStats = {
  total_collect: number
  total_transfer: number
  collect_evolution: number
  transfer_evolution: number
  countries: OverviewUemoaCountryStats[]
}

export type OverviewUemoaNetworkPeriodData = {
  labels: string[]
  orange: number[]
  mtn: number[]
  wave: number[]
  totals: { orange: string; mtn: string; wave: string }
}

export type OverviewUemoaCorridorStats = {
  label: string
  volume: number
}
