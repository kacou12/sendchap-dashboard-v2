import type { OverviewUemoaCorridorStats, OverviewUemoaNetworkPeriodData } from './overview-uemoa-type'

export const OverviewUemoaRouteApi = {
  default: '/admin/api/v1/overview/uemoa',
  countryDetail: '/admin/api/v1/overview/uemoa/country',
} as const

export const OVERVIEW_UEMOA_COUNTRY_DETAIL_MOCK: Record<
  string,
  { total_collect: number; total_transfer: number; operators: { operator_name: string; operator_code: string; operator_color: string; volume_percentage: number; transaction_count: number; collect_amount: number; transfer_amount: number }[] }
> = {
  SN: {
    total_collect: 3_850_000_000,
    total_transfer: 3_910_000_000,
    operators: [
      { operator_name: 'Wave', operator_code: 'W', operator_color: '#1dc8ff', volume_percentage: 43.7, transaction_count: 112336, collect_amount: 1_690_000_000, transfer_amount: 1_710_000_000 },
      { operator_name: 'Orange Money', operator_code: 'OM', operator_color: '#f58220', volume_percentage: 30.3, transaction_count: 77928, collect_amount: 1_170_000_000, transfer_amount: 1_190_000_000 },
      { operator_name: 'Free Money', operator_code: 'FM', operator_color: '#D32F2F', volume_percentage: 24.6, transaction_count: 63150, collect_amount: 947_000_000, transfer_amount: 961_000_000 },
    ],
  },
  CI: {
    total_collect: 3_970_000_000,
    total_transfer: 3_920_000_000,
    operators: [
      { operator_name: 'Orange Money', operator_code: 'OM', operator_color: '#f58220', volume_percentage: 45.2, transaction_count: 18200, collect_amount: 1_790_000_000, transfer_amount: 1_770_000_000 },
      { operator_name: 'MTN MoMo', operator_code: 'MT', operator_color: '#ffc403', volume_percentage: 35.1, transaction_count: 13800, collect_amount: 1_390_000_000, transfer_amount: 1_380_000_000 },
      { operator_name: 'Wave', operator_code: 'W', operator_color: '#1dc8ff', volume_percentage: 19.7, transaction_count: 7150, collect_amount: 790_000_000, transfer_amount: 770_000_000 },
    ],
  },
  ML: {
    total_collect: 2_220_000_000,
    total_transfer: 2_190_000_000,
    operators: [
      { operator_name: 'Orange Money', operator_code: 'OM', operator_color: '#f58220', volume_percentage: 52.0, transaction_count: 11900, collect_amount: 1_155_000_000, transfer_amount: 1_140_000_000 },
      { operator_name: 'Moov Money', operator_code: 'MV', operator_color: '#005ca8', volume_percentage: 48.0, transaction_count: 11014, collect_amount: 1_065_000_000, transfer_amount: 1_050_000_000 },
    ],
  },
  BF: {
    total_collect: 1_430_000_000,
    total_transfer: 1_490_000_000,
    operators: [
      { operator_name: 'Orange Money', operator_code: 'OM', operator_color: '#f58220', volume_percentage: 48.5, transaction_count: 7952, collect_amount: 693_000_000, transfer_amount: 722_000_000 },
      { operator_name: 'Moov Money', operator_code: 'MV', operator_color: '#005ca8', volume_percentage: 51.5, transaction_count: 8445, collect_amount: 737_000_000, transfer_amount: 768_000_000 },
    ],
  },
  BJ: {
    total_collect: 1_040_000_000,
    total_transfer: 1_070_000_000,
    operators: [
      { operator_name: 'MTN MoMo', operator_code: 'MT', operator_color: '#ffc403', volume_percentage: 60.0, transaction_count: 7216, collect_amount: 624_000_000, transfer_amount: 642_000_000 },
      { operator_name: 'Moov Money', operator_code: 'MV', operator_color: '#005ca8', volume_percentage: 40.0, transaction_count: 4811, collect_amount: 416_000_000, transfer_amount: 428_000_000 },
    ],
  },
  TG: {
    total_collect: 789_000_000,
    total_transfer: 808_000_000,
    operators: [
      { operator_name: 'Flooz', operator_code: 'FL', operator_color: '#005ca8', volume_percentage: 55.0, transaction_count: 4937, collect_amount: 433_000_000, transfer_amount: 444_000_000 },
      { operator_name: 'T-Money', operator_code: 'TM', operator_color: '#22C55E', volume_percentage: 45.0, transaction_count: 4041, collect_amount: 356_000_000, transfer_amount: 364_000_000 },
    ],
  },
  NE: {
    total_collect: 570_000_000,
    total_transfer: 580_000_000,
    operators: [
      { operator_name: 'Airtel Money', operator_code: 'AM', operator_color: '#D32F2F', volume_percentage: 62.0, transaction_count: 3870, collect_amount: 353_000_000, transfer_amount: 359_000_000 },
      { operator_name: 'Moov Money', operator_code: 'MV', operator_color: '#005ca8', volume_percentage: 38.0, transaction_count: 2372, collect_amount: 217_000_000, transfer_amount: 221_000_000 },
    ],
  },
  GW: {
    total_collect: 261_000_000,
    total_transfer: 271_000_000,
    operators: [
      { operator_name: 'Orange Money', operator_code: 'OM', operator_color: '#f58220', volume_percentage: 70.0, transaction_count: 2401, collect_amount: 182_700_000, transfer_amount: 189_700_000 },
      { operator_name: 'Moov Money', operator_code: 'MV', operator_color: '#005ca8', volume_percentage: 30.0, transaction_count: 1029, collect_amount: 78_300_000, transfer_amount: 81_300_000 },
    ],
  },
}

export const OVERVIEW_UEMOA_NETWORK_MOCK: Record<'7j' | '15j' | '30j', OverviewUemoaNetworkPeriodData> = {
  '7j': {
    labels: ['Jan 9', 'Jan 10', 'Jan 11', 'Jan 12', 'Jan 13', 'Jan 14', 'Jan 15'],
    orange: [0.62, 0.68, 0.74, 0.80, 0.87, 0.93, 1.00],
    mtn: [0.50, 0.55, 0.60, 0.66, 0.72, 0.78, 0.85],
    wave: [0.76, 0.84, 0.93, 1.02, 1.08, 1.14, 1.20],
    totals: { orange: '2.8Mrd', mtn: '2.2Mrd', wave: '3.4Mrd' },
  },
  '15j': {
    labels: ['Jan 1', 'Jan 2', 'Jan 4', 'Jan 6', 'Jan 7', 'Jan 9', 'Jan 11', 'Jan 13', 'Jan 15'],
    orange: [0.29, 0.35, 0.43, 0.52, 0.60, 0.70, 0.80, 0.91, 1.00],
    mtn: [0.28, 0.33, 0.40, 0.48, 0.55, 0.63, 0.72, 0.81, 0.90],
    wave: [0.30, 0.38, 0.49, 0.62, 0.72, 0.84, 0.96, 1.08, 1.20],
    totals: { orange: '5.2Mrd', mtn: '4.1Mrd', wave: '6.5Mrd' },
  },
  '30j': {
    labels: ['Jan 1', 'Jan 5', 'Jan 8', 'Jan 11', 'Jan 14', 'Jan 18', 'Jan 22', 'Jan 26', 'Jan 30'],
    orange: [0.18, 0.28, 0.38, 0.49, 0.60, 0.72, 0.83, 0.92, 1.00],
    mtn: [0.15, 0.24, 0.34, 0.44, 0.54, 0.65, 0.75, 0.84, 0.92],
    wave: [0.20, 0.32, 0.46, 0.61, 0.76, 0.91, 1.04, 1.13, 1.20],
    totals: { orange: '9.8Mrd', mtn: '7.8Mrd', wave: '12.3Mrd' },
  },
}

export const OVERVIEW_UEMOA_TOP_CORRIDORS_MOCK: OverviewUemoaCorridorStats[] = [
  { label: 'SN↔CI', volume: 4_200_000_000 },
  { label: 'SN↔ML', volume: 3_100_000_000 },
  { label: 'CI↔BF', volume: 2_700_000_000 },
  { label: 'ML↔BF', volume: 1_600_000_000 },
  { label: 'SN↔BJ', volume: 1_400_000_000 },
  { label: 'TG↔BJ', volume: 1_200_000_000 },
]
