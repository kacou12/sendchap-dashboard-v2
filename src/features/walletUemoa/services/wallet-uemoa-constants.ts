import type { WalletCountry, WalletStats, WalletStatus } from './wallet-uemoa-type'

export const WalletUemoaRouteApi = {
  default: '/admin/api/v1/wallet/uemoa',
} as const

// ─── Status config (calqué sur KYCStatusEnum) ────────────────────────────────

export const WALLET_STATUS_CONFIG = Object.freeze({
  normal: {
    value: 'normal' as WalletStatus,
    name: 'Normal',
    color: '#E9F9F3',
    textColor: '#00bc7d',
    border: '#D1EEE4',
  },
  attention: {
    value: 'attention' as WalletStatus,
    name: 'Attention',
    color: '#FEF1E8',
    textColor: '#ff6900',
    border: '#FCDFCD',
  },
  critique: {
    value: 'critique' as WalletStatus,
    name: 'Critique',
    color: '#FFCDD2',
    textColor: '#D32F2F',
    border: '#FF9E80',
  },
})

// ─── Status filter options ────────────────────────────────────────────────────

export const WALLET_STATUS_FILTER_OPTIONS = [
  { name: 'Tous les statuts', value: 'all' },
  { name: 'Normal', value: 'normal' },
  { name: 'Attention', value: 'attention' },
  { name: 'Critique', value: 'critique' },
]

// ─── Flagcdn helper ──────────────────────────────────────────────────────────

export function getFlagUrl(countryCode: string): string {
  return `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`
}

// ─── Mock data ───────────────────────────────────────────────────────────────

export const WALLET_UEMOA_STATS_MOCK: WalletStats = {
  total_balance: 1_780_000_000,
  entries_24h: 499_000_000,
  exits_24h: 473_000_000,
  alerts_count: 4,
}

export const WALLET_UEMOA_COUNTRIES_MOCK: WalletCountry[] = [
  {
    country_code: 'SN',
    country_name: 'Senegal',
    balance: 485_000_000,
    balance_min: 100_000_000,
    balance_max: 1_000_000_000,
    entries_24h: 125_000_000,
    exits_24h: 98_000_000,
    status: 'normal',
    networks: [
      { name: 'Wave', balance: 285_000_000, is_active: true },
      { name: 'Orange Money', balance: 150_000_000, is_active: true },
      { name: 'Free Money', balance: 50_000_000, is_active: true },
    ],
  },
  {
    country_code: 'CI',
    country_name: "Cote d'Ivoire",
    balance: 620_000_000,
    balance_min: 150_000_000,
    balance_max: 1_200_000_000,
    entries_24h: 145_000_000,
    exits_24h: 112_000_000,
    status: 'normal',
    networks: [
      { name: 'Wave', balance: 320_000_000, is_active: true },
      { name: 'Orange Money', balance: 180_000_000, is_active: true },
      { name: 'MTN MoMo', balance: 120_000_000, is_active: true },
    ],
  },
  {
    country_code: 'ML',
    country_name: 'Mali',
    balance: 125_000_000,
    balance_min: 80_000_000,
    balance_max: 500_000_000,
    entries_24h: 42_000_000,
    exits_24h: 58_000_000,
    status: 'attention',
    networks: [
      { name: 'Orange Money', balance: 82_000_000, is_active: true },
      { name: 'Moov Money', balance: 43_000_000, is_active: false },
    ],
  },
  {
    country_code: 'BF',
    country_name: 'Burkina Faso',
    balance: 245_000_000,
    balance_min: 80_000_000,
    balance_max: 600_000_000,
    entries_24h: 67_000_000,
    exits_24h: 54_000_000,
    status: 'normal',
    networks: [
      { name: 'Orange Money', balance: 145_000_000, is_active: true },
      { name: 'Moov Money', balance: 100_000_000, is_active: true },
    ],
  },
  {
    country_code: 'BJ',
    country_name: 'Benin',
    balance: 88_000_000,
    balance_min: 60_000_000,
    balance_max: 350_000_000,
    entries_24h: 28_000_000,
    exits_24h: 35_000_000,
    status: 'attention',
    networks: [
      { name: 'MTN MoMo', balance: 55_000_000, is_active: true },
      { name: 'Moov Money', balance: 33_000_000, is_active: false },
    ],
  },
  {
    country_code: 'TG',
    country_name: 'Togo',
    balance: 52_000_000,
    balance_min: 50_000_000,
    balance_max: 300_000_000,
    entries_24h: 18_000_000,
    exits_24h: 24_000_000,
    status: 'critique',
    networks: [
      { name: 'Flooz', balance: 30_000_000, is_active: true },
      { name: 'T-Money', balance: 22_000_000, is_active: false },
    ],
  },
  {
    country_code: 'NE',
    country_name: 'Niger',
    balance: 98_000_000,
    balance_min: 50_000_000,
    balance_max: 300_000_000,
    entries_24h: 22_000_000,
    exits_24h: 19_000_000,
    status: 'normal',
    networks: [
      { name: 'Airtel Money', balance: 58_000_000, is_active: true },
      { name: 'Orange Money', balance: 40_000_000, is_active: true },
    ],
  },
  {
    country_code: 'GW',
    country_name: 'Guinee-Bissau',
    balance: 67_000_000,
    balance_min: 30_000_000,
    balance_max: 200_000_000,
    entries_24h: 12_000_000,
    exits_24h: 15_000_000,
    status: 'critique',
    networks: [
      { name: 'Orange Money', balance: 67_000_000, is_active: true },
    ],
  },
]
