import type { CountrySetting, ExternalCorridorFee, LocalFee, UemoaCorridorFee } from '../services/corridors-type'

const flagUrl = (iso: string) => `https://flagcdn.com/w80/${iso.toLowerCase()}.png`
const logoUrl = (name: string) =>
  `https://sendchap-countries.s3.us-east-1.amazonaws.com/operators/${name}.png`

// ─── Countries ────────────────────────────────────────────────────────────────
const SN = { id: 'sn', name: 'Senegal', iso_code: 'SN', flag: flagUrl('sn') }
const CI = { id: 'ci', name: "Cote d'Ivoire", iso_code: 'CI', flag: flagUrl('ci') }
const ML = { id: 'ml', name: 'Mali', iso_code: 'ML', flag: flagUrl('ml') }
const BF = { id: 'bf', name: 'Burkina Faso', iso_code: 'BF', flag: flagUrl('bf') }
const BJ = { id: 'bj', name: 'Benin', iso_code: 'BJ', flag: flagUrl('bj') }
const TG = { id: 'tg', name: 'Togo', iso_code: 'TG', flag: flagUrl('tg') }
const NE = { id: 'ne', name: 'Niger', iso_code: 'NE', flag: flagUrl('ne') }
const GW = { id: 'gw', name: 'Guinee-Bissau', iso_code: 'GW', flag: flagUrl('gw') }
const CM = { id: 'cm', name: 'Cameroun', iso_code: 'CM', flag: flagUrl('cm') }
const GA = { id: 'ga', name: 'Gabon', iso_code: 'GA', flag: flagUrl('ga') }
const CG = { id: 'cg', name: 'Congo', iso_code: 'CG', flag: flagUrl('cg') }
const CA = { id: 'ca', name: 'Canada', iso_code: 'CA', flag: flagUrl('ca') }

// ─── Operators ────────────────────────────────────────────────────────────────
const ORANGE_MONEY = { id: 'om', name: 'Orange Money', color: '#FF6B00', logo: logoUrl('Orange') }
const WAVE = { id: 'wave', name: 'Wave', color: '#1DA6D2', logo: logoUrl('Wave') }
const FREE_MONEY = { id: 'fm', name: 'Free Money', color: '#00A651', logo: logoUrl('Free') }
const E_MONEY = { id: 'em', name: 'E-Money', color: '#D32F2F', logo: logoUrl('EMoney') }
const MTN_MOMO = { id: 'mtn', name: 'MTN MoMo', color: '#FFCC00', logo: logoUrl('MTN') }
const MOOV_MONEY = { id: 'moov', name: 'Moov Money', color: '#0033A0', logo: logoUrl('Moov') }

// ─── Local Fees ───────────────────────────────────────────────────────────────
export const localFeesMock: LocalFee[] = [
  { id: 'lf-1', country: SN, operator: ORANGE_MONEY, fixed_fee: 0, variable_fee: 0.8, min_fee: 50, max_fee: 4000, status: 'active' },
  { id: 'lf-2', country: SN, operator: WAVE, fixed_fee: 0, variable_fee: 0.5, min_fee: 0, max_fee: 3000, status: 'active' },
  { id: 'lf-3', country: SN, operator: FREE_MONEY, fixed_fee: 25, variable_fee: 1, min_fee: 100, max_fee: 5000, status: 'active' },
  { id: 'lf-4', country: SN, operator: E_MONEY, fixed_fee: 50, variable_fee: 1.2, min_fee: 150, max_fee: 6000, status: 'limited' },
  { id: 'lf-5', country: CI, operator: ORANGE_MONEY, fixed_fee: 0, variable_fee: 0.9, min_fee: 50, max_fee: 4500, status: 'active' },
  { id: 'lf-6', country: CI, operator: MTN_MOMO, fixed_fee: 50, variable_fee: 0.8, min_fee: 100, max_fee: 5000, status: 'active' },
  { id: 'lf-7', country: CI, operator: WAVE, fixed_fee: 0, variable_fee: 0.5, min_fee: 0, max_fee: 3000, status: 'active' },
  { id: 'lf-8', country: CI, operator: MOOV_MONEY, fixed_fee: 25, variable_fee: 1, min_fee: 100, max_fee: 5000, status: 'active' },
  { id: 'lf-9', country: ML, operator: ORANGE_MONEY, fixed_fee: 0, variable_fee: 0.8, min_fee: 50, max_fee: 4000, status: 'active' },
  { id: 'lf-10', country: ML, operator: MOOV_MONEY, fixed_fee: 25, variable_fee: 1, min_fee: 100, max_fee: 5000, status: 'active' },
]

// ─── UEMOA Corridors ──────────────────────────────────────────────────────────
export const uemoaCorridorsMock: UemoaCorridorFee[] = [
  { id: 'uc-1', from_country: SN, to_country: CI, fixed_fee: 200, variable_fee: 1.5, min_fee: 500, max_fee: 15000, status: 'active' },
  { id: 'uc-2', from_country: SN, to_country: ML, fixed_fee: 150, variable_fee: 1.8, min_fee: 500, max_fee: 12000, status: 'active' },
  { id: 'uc-3', from_country: SN, to_country: BF, fixed_fee: 200, variable_fee: 1.5, min_fee: 500, max_fee: 15000, status: 'active' },
  { id: 'uc-4', from_country: SN, to_country: BJ, fixed_fee: 250, variable_fee: 2, min_fee: 600, max_fee: 18000, status: 'active' },
  { id: 'uc-5', from_country: SN, to_country: TG, fixed_fee: 250, variable_fee: 2, min_fee: 600, max_fee: 18000, status: 'active' },
  { id: 'uc-6', from_country: SN, to_country: NE, fixed_fee: 200, variable_fee: 1.8, min_fee: 500, max_fee: 15000, status: 'active' },
  { id: 'uc-7', from_country: SN, to_country: GW, fixed_fee: 300, variable_fee: 2.5, min_fee: 750, max_fee: 20000, status: 'limited' },
  { id: 'uc-8', from_country: CI, to_country: SN, fixed_fee: 200, variable_fee: 1.5, min_fee: 500, max_fee: 15000, status: 'active' },
  { id: 'uc-9', from_country: CI, to_country: ML, fixed_fee: 150, variable_fee: 1.4, min_fee: 450, max_fee: 12000, status: 'active' },
  { id: 'uc-10', from_country: CI, to_country: BF, fixed_fee: 200, variable_fee: 1.5, min_fee: 500, max_fee: 15000, status: 'active' },
]

// ─── Country Settings ─────────────────────────────────────────────────────────
export const countrySettingsMock: CountrySetting[] = [
  { id: 'cs-1', country: SN, fees_percent: 3.1, international_fees_percent: 3.5, daily_limit_unverified: 600000, monthly_limit_unverified: 1000000, daily_limit_verified: 2000000, monthly_limit_verified: 4000000, gift_cards_available: false },
  { id: 'cs-2', country: CI, fees_percent: 3.0, international_fees_percent: 3.5, daily_limit_unverified: 500000, monthly_limit_unverified: 1000000, daily_limit_verified: 2000000, monthly_limit_verified: 4000000, gift_cards_available: true },
  { id: 'cs-3', country: ML, fees_percent: 3.2, international_fees_percent: 3.8, daily_limit_unverified: 500000, monthly_limit_unverified: 1000000, daily_limit_verified: 1500000, monthly_limit_verified: 3000000, gift_cards_available: false },
  { id: 'cs-4', country: BF, fees_percent: 3.2, international_fees_percent: 3.8, daily_limit_unverified: 500000, monthly_limit_unverified: 1000000, daily_limit_verified: 1500000, monthly_limit_verified: 3000000, gift_cards_available: false },
  { id: 'cs-5', country: BJ, fees_percent: 3.3, international_fees_percent: 4.0, daily_limit_unverified: 400000, monthly_limit_unverified: 800000, daily_limit_verified: 1500000, monthly_limit_verified: 3000000, gift_cards_available: false },
  { id: 'cs-6', country: TG, fees_percent: 3.3, international_fees_percent: 4.0, daily_limit_unverified: 400000, monthly_limit_unverified: 800000, daily_limit_verified: 1500000, monthly_limit_verified: 3000000, gift_cards_available: false },
  { id: 'cs-7', country: NE, fees_percent: 3.4, international_fees_percent: 4.0, daily_limit_unverified: 400000, monthly_limit_unverified: 800000, daily_limit_verified: 1500000, monthly_limit_verified: 3000000, gift_cards_available: false },
]

// ─── External Corridors (Hors UEMOA) ─────────────────────────────────────────
export const externalCorridorsMock: ExternalCorridorFee[] = [
  { id: 'ec-1', from_country: SN, to_country: CM, zone: 'Zone CEMAC', fixed_fee: 500, variable_fee: 2.5, min_fee: 1000, max_fee: 25000, status: 'active' },
  { id: 'ec-2', from_country: SN, to_country: GA, zone: 'Zone CEMAC', fixed_fee: 600, variable_fee: 2.8, min_fee: 1200, max_fee: 28000, status: 'active' },
  { id: 'ec-3', from_country: CI, to_country: CM, zone: 'Zone CEMAC', fixed_fee: 450, variable_fee: 2.3, min_fee: 900, max_fee: 23000, status: 'active' },
  { id: 'ec-4', from_country: CI, to_country: CG, zone: 'Zone CEMAC', fixed_fee: 550, variable_fee: 2.6, min_fee: 1100, max_fee: 26000, status: 'active' },
  { id: 'ec-5', from_country: ML, to_country: CM, zone: 'Zone CEMAC', fixed_fee: 500, variable_fee: 2.5, min_fee: 1000, max_fee: 25000, status: 'limited' },
  { id: 'ec-6', from_country: SN, to_country: CA, zone: 'Amerique du Nord', fixed_fee: 1500, variable_fee: 3.5, min_fee: 2500, max_fee: 50000, status: 'active' },
  { id: 'ec-7', from_country: CI, to_country: CA, zone: 'Amerique du Nord', fixed_fee: 1500, variable_fee: 3.5, min_fee: 2500, max_fee: 50000, status: 'active' },
  { id: 'ec-8', from_country: ML, to_country: CA, zone: 'Amerique du Nord', fixed_fee: 1600, variable_fee: 3.8, min_fee: 2800, max_fee: 55000, status: 'active' },
  { id: 'ec-9', from_country: BF, to_country: CA, zone: 'Amerique du Nord', fixed_fee: 1600, variable_fee: 3.8, min_fee: 2800, max_fee: 55000, status: 'limited' },
]
