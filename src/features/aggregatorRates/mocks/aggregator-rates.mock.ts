import type { AggregatorRate, DirectOperatorRate } from '../services/aggregator-rates-type'

const flagUrl = (iso: string) => `https://flagcdn.com/w80/${iso.toLowerCase()}.png`
const logoUrl = (name: string) =>
  `https://sendchap-countries.s3.us-east-1.amazonaws.com/operators/${name}.png`

// ─── Operators catalog ────────────────────────────────────────────────────────
const ORANGE_SN = { id: 'om-sn', name: 'Orange Money', color: '#FF6B00', logo: logoUrl('Orange'), country_code: 'SN' }
const ORANGE_CI = { id: 'om-ci', name: 'Orange Money', color: '#FF6B00', logo: logoUrl('Orange'), country_code: 'CI' }
const WAVE_SN = { id: 'wave-sn', name: 'Wave', color: '#1DA6D2', logo: logoUrl('Wave'), country_code: 'SN' }
const WAVE_CI = { id: 'wave-ci', name: 'Wave', color: '#1DA6D2', logo: logoUrl('Wave'), country_code: 'CI' }
const MTN = { id: 'mtn', name: 'MTN MoMo', color: '#FFCC00', logo: logoUrl('MTN'), country_code: 'CI' }
const MOOV = { id: 'moov', name: 'Moov Money', color: '#0033A0', logo: logoUrl('Moov'), country_code: 'BJ' }
const FREE = { id: 'free', name: 'Free Money', color: '#00A651', logo: logoUrl('Free'), country_code: 'SN' }

// backward compat aliases
const ORANGE = ORANGE_SN
const WAVE = WAVE_SN

// ─── Aggregators ──────────────────────────────────────────────────────────────
export const aggregatorRatesMock: AggregatorRate[] = [
  {
    id: 'payswitch',
    name: 'PaySwitch',
    color: '#3B4FDB',
    collect_percent: 1.5,
    collect_fixed: 0,
    transfer_percent: 1.2,
    transfer_fixed: 25,
    status: 'active',
    operators: [
      { ...ORANGE_SN, collect_percent: 1.5, collect_fixed: 0, transfer_percent: 1.2, transfer_fixed: 25 },
      { ...WAVE_SN, collect_percent: 1.3, collect_fixed: 0, transfer_percent: 1.0, transfer_fixed: 0 },
      { ...ORANGE_CI, collect_percent: 1.5, collect_fixed: 0, transfer_percent: 1.2, transfer_fixed: 25 },
      { ...MTN, collect_percent: 1.6, collect_fixed: 5, transfer_percent: 1.3, transfer_fixed: 20 },
    ],
  },
  {
    id: 'cinetpay',
    name: 'CinetPay',
    color: '#FF7A00',
    collect_percent: 1.8,
    collect_fixed: 0,
    transfer_percent: 1.4,
    transfer_fixed: 0,
    status: 'active',
    operators: [
      { ...ORANGE_SN, collect_percent: 1.8, collect_fixed: 0, transfer_percent: 1.4, transfer_fixed: 0 },
      { ...WAVE_SN, collect_percent: 1.6, collect_fixed: 0, transfer_percent: 1.2, transfer_fixed: 0 },
      { ...WAVE_CI, collect_percent: 1.6, collect_fixed: 0, transfer_percent: 1.2, transfer_fixed: 0 },
      { ...MOOV, collect_percent: 1.9, collect_fixed: 0, transfer_percent: 1.5, transfer_fixed: 10 },
    ],
  },
  {
    id: 'hub2',
    name: 'Hub2',
    color: '#8B5CF6',
    collect_percent: 1.2,
    collect_fixed: 10,
    transfer_percent: 1.0,
    transfer_fixed: 15,
    status: 'active',
    operators: [
      { ...ORANGE_CI, collect_percent: 1.2, collect_fixed: 10, transfer_percent: 1.0, transfer_fixed: 15 },
      { ...MTN, collect_percent: 1.3, collect_fixed: 10, transfer_percent: 1.1, transfer_fixed: 15 },
    ],
  },
  {
    id: 'pawapay',
    name: 'Pawapay',
    color: '#2563EB',
    collect_percent: 1.6,
    collect_fixed: 0,
    transfer_percent: 1.3,
    transfer_fixed: 20,
    status: 'active',
    operators: [
      { ...ORANGE_SN, collect_percent: 1.6, collect_fixed: 0, transfer_percent: 1.3, transfer_fixed: 20 },
      { ...WAVE_SN, collect_percent: 1.4, collect_fixed: 0, transfer_percent: 1.1, transfer_fixed: 0 },
      { ...MTN, collect_percent: 1.7, collect_fixed: 0, transfer_percent: 1.4, transfer_fixed: 15 },
      { ...MOOV, collect_percent: 1.8, collect_fixed: 5, transfer_percent: 1.5, transfer_fixed: 20 },
    ],
  },
]

// ─── Direct Operators ─────────────────────────────────────────────────────────
export const directOperatorRatesMock: DirectOperatorRate[] = [
  {
    id: 'do-1',
    name: 'Orange Money',
    color: '#FF6B00',
    logo: logoUrl('Orange'),
    country: { id: 'sn', name: 'Senegal', iso_code: 'SN', flag: flagUrl('sn') },
    collect_percent: 0.8,
    collect_fixed: 0,
    transfer_percent: 0.6,
    transfer_fixed: 0,
    status: 'active',
  },
  {
    id: 'do-2',
    name: 'Wave',
    color: '#1DA6D2',
    logo: logoUrl('Wave'),
    country: { id: 'sn', name: 'Senegal', iso_code: 'SN', flag: flagUrl('sn') },
    collect_percent: 0.5,
    collect_fixed: 0,
    transfer_percent: 0.4,
    transfer_fixed: 0,
    status: 'active',
  },
  {
    id: 'do-3',
    name: 'MTN MoMo',
    color: '#FFCC00',
    logo: logoUrl('MTN'),
    country: { id: 'ci', name: "Cote d'Ivoire", iso_code: 'CI', flag: flagUrl('ci') },
    collect_percent: 1.0,
    collect_fixed: 0,
    transfer_percent: 0.8,
    transfer_fixed: 10,
    status: 'active',
  },
  {
    id: 'do-4',
    name: 'Orange Money',
    color: '#FF6B00',
    logo: logoUrl('Orange'),
    country: { id: 'ci', name: "Cote d'Ivoire", iso_code: 'CI', flag: flagUrl('ci') },
    collect_percent: 0.9,
    collect_fixed: 0,
    transfer_percent: 0.7,
    transfer_fixed: 0,
    status: 'active',
  },
  {
    id: 'do-5',
    name: 'Moov Money',
    color: '#0033A0',
    logo: logoUrl('Moov'),
    country: { id: 'bj', name: 'Benin', iso_code: 'BJ', flag: flagUrl('bj') },
    collect_percent: 1.2,
    collect_fixed: 0,
    transfer_percent: 1.0,
    transfer_fixed: 15,
    status: 'inactive',
  },
  {
    id: 'do-6',
    name: 'Free Money',
    color: '#00A651',
    logo: logoUrl('Free'),
    country: { id: 'sn', name: 'Senegal', iso_code: 'SN', flag: flagUrl('sn') },
    collect_percent: 1.1,
    collect_fixed: 5,
    transfer_percent: 0.9,
    transfer_fixed: 0,
    status: 'active',
  },
]
