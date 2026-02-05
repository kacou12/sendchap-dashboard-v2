export interface DashboardRemittanceResponse {
  period: string
  date_range: DateRange
  total_stats: TotalStatsRemittance
  countries: CountriesRemittance
}

interface DateRange {
  start: string
  end: string
}

interface TotalStatsRemittance {
  total_collected_euro: number
  total_transferred_cfa: number
}

interface CountriesRemittance {
  collect: CountryDataEuro[]
  transfer: CountryDataCFA[]
}

export interface CountryDataEuro {
  country_id: string
  country_name: string
  country_code: string
  total_amount_euro: number
  total_count: number
  percentage: number
  country_flag_url?: string
}

export interface CountryDataCFA {
  country_id: string
  country_name: string
  country_code: string
  total_amount_cfa: number
  total_count: number
  percentage: number
  country_flag_url?: string
}

// Type pour le composant DoughnutCard adapté aux pays
export interface CustomRemittanceChartDataBloc {
  sum_txns: number
  sum_txns_group_by_country?: SumTxnsGroupByCountry[]
  current_period_stats?: CustomRemittancePeriodStats
}

export interface SumTxnsGroupByCountry {
  country: Country
  sum_txns: number
}

export interface Country {
  name: string
  flag_url: string
  code: string
}

export interface CustomRemittancePeriodStats {
  count_txns: number
  sum_txns: number
}
