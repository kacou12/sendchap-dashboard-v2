import type {
  AmlAlert,
  AmlFiltersPayload,
  ConformityListResponse,
  KycFiltersPayload,
  KycVerification,
} from '../services/conformity-type'

export const MOCK_KYC_VERIFICATIONS: KycVerification[] = [
  {
    id: 'KYC-001',
    user_name: 'Amadou Diallo',
    user_phone: '+221 77 123 45 67',
    country_iso: 'sn',
    type: 'Identity',
    status: 'pending',
    date: '27/01/2026 09:15',
    documents: [
      { type: 'cni', label: 'CNI' },
      { type: 'selfie', label: 'Selfie' },
    ],
  },
  {
    id: 'KYC-002',
    user_name: 'Fatou Kouame',
    user_phone: '+225 07 89 12 34',
    country_iso: 'ci',
    type: 'Address',
    status: 'pending',
    date: '27/01/2026 08:45',
    documents: [{ type: 'facture', label: 'Facture' }],
  },
  {
    id: 'KYC-003',
    user_name: 'Ibrahim Traore',
    user_phone: '+223 76 54 32 10',
    country_iso: 'ml',
    type: 'Identity',
    status: 'in_review',
    date: '26/01/2026 16:30',
    documents: [
      { type: 'passeport', label: 'Passeport' },
      { type: 'selfie', label: 'Selfie' },
    ],
  },
  {
    id: 'KYC-004',
    user_name: 'Mariama Balde',
    user_phone: '+226 70 11 22 33',
    country_iso: 'bf',
    type: 'Identity',
    status: 'approved',
    date: '25/01/2026 14:20',
    documents: [
      { type: 'cni', label: 'CNI' },
      { type: 'selfie', label: 'Selfie' },
    ],
  },
  {
    id: 'KYC-005',
    user_name: 'Ousmane Sow',
    user_phone: '+221 78 99 88 77',
    country_iso: 'sn',
    type: 'Identity',
    status: 'rejected',
    date: '24/01/2026 11:00',
    documents: [{ type: 'cni', label: 'CNI' }],
  },
]

export function getMockKycVerifications(
  filters: KycFiltersPayload,
): ConformityListResponse<KycVerification> {
  let items = [...MOCK_KYC_VERIFICATIONS]

  if (filters.status) {
    items = items.filter((k) => k.status === filters.status)
  }
  if (filters.query?.trim()) {
    const q = filters.query.toLowerCase()
    items = items.filter(
      (k) =>
        k.user_name.toLowerCase().includes(q) ||
        k.id.toLowerCase().includes(q) ||
        k.user_phone.includes(q),
    )
  }

  const total = items.length
  const { page, limit } = filters.pagination
  items = items.slice((page - 1) * limit, page * limit)

  return { items, metadata: { count: total } }
}

export const MOCK_AML_ALERTS: AmlAlert[] = [
  {
    id: 'AML-001',
    user_name: 'Moussa Keita',
    user_phone: '+228 90 33 22 11',
    country_iso: 'tg',
    description: 'Volume de transactions elevé sur 24h',
    date: '27/01/2026 10:30',
    severity: 'high',
    amount: 4500000,
  },
  {
    id: 'AML-002',
    user_name: 'Kadiatou Camara',
    user_phone: '+227 96 44 55 66',
    country_iso: 'ne',
    description: 'Transactions repetitives de meme montant',
    date: '27/01/2026 09:15',
    severity: 'medium',
    amount: 1200000,
  },
  {
    id: 'AML-003',
    user_name: 'Sekou Diarra',
    user_phone: '+223 65 77 88 99',
    country_iso: 'ml',
    description: 'Correspondance avec liste de surveillance',
    date: '26/01/2026 22:45',
    severity: 'critical',
    amount: 850000,
  },
]

export function getMockAmlAlerts(
  filters: AmlFiltersPayload,
): ConformityListResponse<AmlAlert> {
  let items = [...MOCK_AML_ALERTS]

  if (filters.severity) {
    items = items.filter((a) => a.severity === filters.severity)
  }
  if (filters.query?.trim()) {
    const q = filters.query.toLowerCase()
    items = items.filter(
      (a) =>
        a.user_name.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q),
    )
  }

  const total = items.length
  const { page, limit } = filters.pagination
  items = items.slice((page - 1) * limit, page * limit)

  return { items, metadata: { count: total } }
}
