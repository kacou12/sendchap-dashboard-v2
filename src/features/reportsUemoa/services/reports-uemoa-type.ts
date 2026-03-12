export type ReportsUemoaStats = {
  total_volume: number
  total_transactions: number
  total_revenue: number
  avg_growth: number
  volume_evolution: number
  transactions_evolution: number
  revenue_evolution: number
}

export type ReportsUemoaCountryStats = {
  country_name: string
  amount: number
  transactions: number
  evolution: number
}

export type ReportsUemoaMonthlyData = {
  labels: string[]
  volume: number[]
  revenue: number[]
}
