import type {
  RepartitionUemoaCountry,
  RepartitionUemoaOperatorSummary,
  RepartitionUemoaStats,
  RepartitionUemoaVolumeData,
} from './repartition-uemoa-type'

export const RepartitionUemoaRouteApi = {
  default: '/admin/api/v1/repartition/uemoa',
} as const

export const REPARTITION_UEMOA_STATS_MOCK: RepartitionUemoaStats = {
  total_collect: 5_000_000_000,
  total_transfer: 4_600_000_000,
  total_transactions: 338_500,
}

export const REPARTITION_UEMOA_VOLUME_MOCK: RepartitionUemoaVolumeData = {
  labels: [
    '24 févr.', '25 févr.', '26 févr.', '27 févr.', '28 févr.',
    '1 mars', '2 mars', '3 mars', '4 mars', '5 mars',
    '6 mars', '7 mars', '8 mars', '9 mars', '10 mars',
  ],
  operators: [
    {
      code: 'wave', name: 'Wave', color: '#1dc8ff', total: '1.4 Mrd',
      data: [80, 82, 90, 88, 95, 120, 115, 105, 110, 100, 105, 108, 130, 150, 145],
    },
    {
      code: 'orange', name: 'Orange Money', color: '#f58220', total: '1.2 Mrd',
      data: [70, 85, 85, 90, 95, 90, 80, 88, 82, 100, 90, 95, 110, 120, 125],
    },
    {
      code: 'mtn', name: 'MTN MoMo', color: '#ffc403', total: '925 M',
      data: [40, 45, 50, 55, 50, 75, 80, 75, 70, 65, 75, 78, 80, 90, 85],
    },
    {
      code: 'moov', name: 'Moov Money', color: '#005ca8', total: '625 M',
      data: [30, 35, 38, 40, 42, 55, 58, 52, 50, 45, 50, 55, 60, 65, 60],
    },
    {
      code: 'free', name: 'Free Money', color: '#D32F2F', total: '325 M',
      data: [20, 22, 25, 28, 30, 32, 30, 28, 25, 22, 25, 28, 32, 35, 30],
    },
  ],
}

export const REPARTITION_UEMOA_COUNTRIES_MOCK: RepartitionUemoaCountry[] = [
  {
    country_code: 'SN',
    country_name: 'Senegal',
    collect_amount: 1_024_000_000,
    transfer_amount: 921_000_000,
    transaction_count: 68_725,
    operators: [
      { operator_name: 'Wave', operator_code: 'WA', operator_color: '#1dc8ff', collect_amount: 356_000_000, transfer_amount: 331_000_000, transaction_count: 23_125, evolution: 15.2 },
      { operator_name: 'Orange Money', operator_code: 'OR', operator_color: '#f58220', collect_amount: 343_000_000, transfer_amount: 315_000_000, transaction_count: 23_100, evolution: 8.5 },
      { operator_name: 'Free Money', operator_code: 'FR', operator_color: '#D32F2F', collect_amount: 325_000_000, transfer_amount: 275_000_000, transaction_count: 22_500, evolution: 22.5 },
    ],
  },
  {
    country_code: 'CI',
    country_name: "Cote d'Ivoire",
    collect_amount: 1_640_000_000,
    transfer_amount: 1_495_000_000,
    transaction_count: 109_650,
    operators: [
      { operator_name: 'Wave', operator_code: 'WA', operator_color: '#1dc8ff', collect_amount: 428_000_000, transfer_amount: 398_000_000, transaction_count: 27_750, evolution: 15.2 },
      { operator_name: 'Orange Money', operator_code: 'OR', operator_color: '#f58220', collect_amount: 392_000_000, transfer_amount: 360_000_000, transaction_count: 26_400, evolution: 8.5 },
      { operator_name: 'MTN MoMo', operator_code: 'MT', operator_color: '#ffc403', collect_amount: 601_000_000, transfer_amount: 536_000_000, transaction_count: 40_625, evolution: 12.3 },
      { operator_name: 'Moov Money', operator_code: 'MO', operator_color: '#005ca8', collect_amount: 219_000_000, transfer_amount: 201_000_000, transaction_count: 14_875, evolution: 6.8 },
    ],
  },
  {
    country_code: 'ML',
    country_name: 'Mali',
    collect_amount: 467_000_000,
    transfer_amount: 431_000_000,
    transaction_count: 31_125,
    operators: [
      { operator_name: 'Orange Money', operator_code: 'OR', operator_color: '#f58220', collect_amount: 171_000_000, transfer_amount: 159_000_000, transaction_count: 11_100, evolution: 15.2 },
      { operator_name: 'Moov Money', operator_code: 'MO', operator_color: '#005ca8', collect_amount: 158_000_000, transfer_amount: 143_000_000, transaction_count: 10_200, evolution: 7.4 },
      { operator_name: 'Wave', operator_code: 'WA', operator_color: '#1dc8ff', collect_amount: 138_000_000, transfer_amount: 129_000_000, transaction_count: 9_825, evolution: 11.0 },
    ],
  },
  {
    country_code: 'BF',
    country_name: 'Burkina Faso',
    collect_amount: 430_000_000,
    transfer_amount: 398_000_000,
    transaction_count: 29_500,
    operators: [
      { operator_name: 'Orange Money', operator_code: 'OR', operator_color: '#f58220', collect_amount: 210_000_000, transfer_amount: 194_000_000, transaction_count: 14_500, evolution: 9.2 },
      { operator_name: 'Moov Money', operator_code: 'MO', operator_color: '#005ca8', collect_amount: 143_000_000, transfer_amount: 133_000_000, transaction_count: 9_250, evolution: 6.1 },
      { operator_name: 'Wave', operator_code: 'WA', operator_color: '#1dc8ff', collect_amount: 77_000_000, transfer_amount: 71_000_000, transaction_count: 5_750, evolution: 13.8 },
    ],
  },
  {
    country_code: 'BJ',
    country_name: 'Benin',
    collect_amount: 312_000_000,
    transfer_amount: 289_000_000,
    transaction_count: 21_200,
    operators: [
      { operator_name: 'MTN MoMo', operator_code: 'MT', operator_color: '#ffc403', collect_amount: 187_000_000, transfer_amount: 173_000_000, transaction_count: 12_700, evolution: 10.4 },
      { operator_name: 'Moov Money', operator_code: 'MO', operator_color: '#005ca8', collect_amount: 125_000_000, transfer_amount: 116_000_000, transaction_count: 8_500, evolution: 5.9 },
    ],
  },
  {
    country_code: 'TG',
    country_name: 'Togo',
    collect_amount: 237_000_000,
    transfer_amount: 218_000_000,
    transaction_count: 16_050,
    operators: [
      { operator_name: 'Flooz', operator_code: 'FL', operator_color: '#005ca8', collect_amount: 130_000_000, transfer_amount: 120_000_000, transaction_count: 8_800, evolution: 14.1 },
      { operator_name: 'T-Money', operator_code: 'TM', operator_color: '#22C55E', collect_amount: 107_000_000, transfer_amount: 98_000_000, transaction_count: 7_250, evolution: 8.3 },
    ],
  },
  {
    country_code: 'NE',
    country_name: 'Niger',
    collect_amount: 171_000_000,
    transfer_amount: 158_000_000,
    transaction_count: 11_750,
    operators: [
      { operator_name: 'Airtel Money', operator_code: 'AM', operator_color: '#D32F2F', collect_amount: 106_000_000, transfer_amount: 98_000_000, transaction_count: 7_300, evolution: 6.7 },
      { operator_name: 'Moov Money', operator_code: 'MO', operator_color: '#005ca8', collect_amount: 65_000_000, transfer_amount: 60_000_000, transaction_count: 4_450, evolution: 4.2 },
    ],
  },
]

export const REPARTITION_UEMOA_OPERATORS_MOCK: Record<string, RepartitionUemoaOperatorSummary> = {
  WA: {
    operator_name: 'Wave',
    operator_code: 'WA',
    operator_color: '#1dc8ff',
    total_collect: 1_400_000_000,
    total_transfer: 1_300_000_000,
    country_breakdown: [
      { country_code: 'SN', country_name: 'Senegal', percentage: 25, transaction_count: 23_125, collect_amount: 356_000_000, transfer_amount: 331_000_000 },
      { country_code: 'CI', country_name: "Cote d'Ivoire", percentage: 35, transaction_count: 27_750, collect_amount: 428_000_000, transfer_amount: 398_000_000 },
      { country_code: 'ML', country_name: 'Mali', percentage: 12, transaction_count: 11_100, collect_amount: 171_000_000, transfer_amount: 159_000_000 },
      { country_code: 'BF', country_name: 'Burkina Faso', percentage: 10, transaction_count: 9_250, collect_amount: 143_000_000, transfer_amount: 133_000_000 },
    ],
  },
  OR: {
    operator_name: 'Orange Money',
    operator_code: 'OR',
    operator_color: '#f58220',
    total_collect: 1_200_000_000,
    total_transfer: 1_100_000_000,
    country_breakdown: [
      { country_code: 'SN', country_name: 'Senegal', percentage: 28, transaction_count: 23_100, collect_amount: 343_000_000, transfer_amount: 315_000_000 },
      { country_code: 'CI', country_name: "Cote d'Ivoire", percentage: 33, transaction_count: 26_400, collect_amount: 392_000_000, transfer_amount: 360_000_000 },
      { country_code: 'ML', country_name: 'Mali', percentage: 20, transaction_count: 16_200, collect_amount: 246_000_000, transfer_amount: 226_000_000 },
      { country_code: 'BF', country_name: 'Burkina Faso', percentage: 19, transaction_count: 15_750, collect_amount: 219_000_000, transfer_amount: 199_000_000 },
    ],
  },
  MT: {
    operator_name: 'MTN MoMo',
    operator_code: 'MT',
    operator_color: '#ffc403',
    total_collect: 925_000_000,
    total_transfer: 856_000_000,
    country_breakdown: [
      { country_code: 'CI', country_name: "Cote d'Ivoire", percentage: 65, transaction_count: 40_625, collect_amount: 601_000_000, transfer_amount: 536_000_000 },
      { country_code: 'BJ', country_name: 'Benin', percentage: 20, transaction_count: 12_700, collect_amount: 187_000_000, transfer_amount: 173_000_000 },
      { country_code: 'NE', country_name: 'Niger', percentage: 15, transaction_count: 9_450, collect_amount: 137_000_000, transfer_amount: 147_000_000 },
    ],
  },
  MO: {
    operator_name: 'Moov Money',
    operator_code: 'MO',
    operator_color: '#005ca8',
    total_collect: 625_000_000,
    total_transfer: 578_000_000,
    country_breakdown: [
      { country_code: 'CI', country_name: "Cote d'Ivoire", percentage: 35, transaction_count: 14_875, collect_amount: 219_000_000, transfer_amount: 201_000_000 },
      { country_code: 'ML', country_name: 'Mali', percentage: 25, transaction_count: 10_200, collect_amount: 158_000_000, transfer_amount: 143_000_000 },
      { country_code: 'BF', country_name: 'Burkina Faso', percentage: 23, transaction_count: 9_250, collect_amount: 143_000_000, transfer_amount: 133_000_000 },
      { country_code: 'BJ', country_name: 'Benin', percentage: 17, transaction_count: 8_500, collect_amount: 105_000_000, transfer_amount: 101_000_000 },
    ],
  },
  FR: {
    operator_name: 'Free Money',
    operator_code: 'FR',
    operator_color: '#D32F2F',
    total_collect: 325_000_000,
    total_transfer: 298_000_000,
    country_breakdown: [
      { country_code: 'SN', country_name: 'Senegal', percentage: 100, transaction_count: 22_500, collect_amount: 325_000_000, transfer_amount: 275_000_000 },
    ],
  },
}

export const REPARTITION_UEMOA_COUNTRY_OPTIONS = [
  { name: 'Tous les pays', value: 'all' },
  { name: 'Senegal', value: 'SN' },
  { name: "Cote d'Ivoire", value: 'CI' },
  { name: 'Mali', value: 'ML' },
  { name: 'Burkina Faso', value: 'BF' },
  { name: 'Benin', value: 'BJ' },
  { name: 'Togo', value: 'TG' },
  { name: 'Niger', value: 'NE' },
]
