import type {
  ReportsUemoaStats,
  ReportsUemoaCountryStats,
  ReportsUemoaMonthlyData,
} from './reports-uemoa-type'

export const ReportsUemoaRouteApi = {
  default: '/admin/api/v1/reports/uemoa',
} as const

export const REPORTS_UEMOA_STATS_MOCK: ReportsUemoaStats = {
  total_volume: 84_600_000_000,
  total_transactions: 668_000,
  total_revenue: 1_286_000_000,
  avg_growth: 9.9,
  volume_evolution: 12.5,
  transactions_evolution: 8.3,
  revenue_evolution: 15.2,
}

export const REPORTS_UEMOA_MONTHLY_MOCK: ReportsUemoaMonthlyData = {
  labels: ['Aout', 'Sept', 'Oct', 'Nov', 'Dec', 'Jan'],
  volume: [11.8, 12.0, 12.6, 13.2, 14.5, 15.9],
  revenue: [195, 200, 215, 207, 212, 250],
}

export const REPORTS_UEMOA_COLLECT_MOCK: ReportsUemoaCountryStats[] = [
  { country_name: 'Senegal', amount: 2_500_000_000, transactions: 45_000, evolution: 18.2 },
  { country_name: "Cote d'Ivoire", amount: 2_200_000_000, transactions: 38_000, evolution: 14.5 },
  { country_name: 'Mali', amount: 1_200_000_000, transactions: 22_000, evolution: -2.1 },
  { country_name: 'Burkina Faso', amount: 1_100_000_000, transactions: 19_000, evolution: 9.8 },
  { country_name: 'Benin', amount: 850_000_000, transactions: 14_000, evolution: 11.3 },
  { country_name: 'Togo', amount: 620_000_000, transactions: 10_500, evolution: 6.7 },
]

export const REPORTS_UEMOA_TRANSFER_MOCK: ReportsUemoaCountryStats[] = [
  { country_name: 'Senegal', amount: 1_700_000_000, transactions: 32_000, evolution: 12.5 },
  { country_name: "Cote d'Ivoire", amount: 1_600_000_000, transactions: 28_000, evolution: 10.8 },
  { country_name: 'Mali', amount: 900_000_000, transactions: 16_000, evolution: -4.8 },
  { country_name: 'Burkina Faso', amount: 800_000_000, transactions: 14_000, evolution: 7.2 },
  { country_name: 'Benin', amount: 640_000_000, transactions: 11_000, evolution: 9.1 },
  { country_name: 'Togo', amount: 480_000_000, transactions: 8_200, evolution: 5.4 },
]
