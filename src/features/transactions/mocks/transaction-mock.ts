import type { PostSearchTransactionResponseWeb } from '@/shared/types/transaction.types'
import type { Attempt, TransactionResponse } from '../services/transaction-type'

// ─── Helpers ────────────────────────────────────────────────────────────────

const makeCountry = (iso: string, name: string) => ({
  id: `country-${iso}`,
  x_id: `xcountry-${iso}`,
  name,
  code: iso,
  iso_code: iso,
  phonenumber_length: 9,
})

const makeProvider = (name: string, isoCode: string, countryName: string) => ({
  id: `provider-${name.toLowerCase().replace(/ /g, '-')}`,
  x_id: `xprovider-${name.toLowerCase().replace(/ /g, '-')}`,
  name,
  image_url: '',
  country_id: `country-${isoCode}`,
  country: makeCountry(isoCode, countryName),
  created_at: '2026-01-01T00:00:00',
  updated_at: '2026-01-01T00:00:00',
})

const makeUser = (id: string, firstname: string, lastname: string, phone: string) => ({
  id,
  firstname,
  lastname,
  email: `${firstname.toLowerCase()}.${lastname.toLowerCase()}@sendchap.com`,
  avatar: '',
  phone,
})

const SYSTEM_USER = makeUser('system', 'Système', '', '')

const SYSTEM_CREATED_BY = {
  id: 'system',
  firstname: 'Système',
  lastname: '',
  email: 'system@sendchap.com',
  avatar: '',
  phone: '',
}

const makeAttempts = (
  txnId: string,
  baseDate: string,
  payerPhone: string,
  payerIso: string,
  beneficiaryPhone: string,
  beneficiaryIso: string,
): Attempt[] => [
  {
    id: `${txnId}-att-1`,
    transaction_id: txnId,
    operation: 'cashin',
    amount: 50000,
    fees: 250,
    currency: 'XOF',
    phone_number: payerPhone,
    country_iso_code: payerIso,
    issuer_name: 'Orange Money',
    provider_transaction_id: 'OM-2026-00123',
    status: 'Successful',
    created_by: SYSTEM_CREATED_BY,
    created_at: baseDate,
  },
  {
    id: `${txnId}-att-2`,
    transaction_id: txnId,
    operation: 'payout',
    amount: 50000,
    fees: 0,
    currency: 'XOF',
    phone_number: beneficiaryPhone,
    country_iso_code: beneficiaryIso,
    issuer_name: 'MTN MoMo',
    provider_transaction_id: 'MTN-2026-00456',
    status: 'Failed',
    failed_reason: '{"code":"INSUFFICIENT_BALANCE","message":"Le solde du compte est insuffisant"}',
    created_by: SYSTEM_CREATED_BY,
    created_at: new Date(new Date(baseDate).getTime() + 8000).toISOString(),
  },
  {
    id: `${txnId}-att-3`,
    transaction_id: txnId,
    operation: 'payout',
    amount: 50000,
    fees: 0,
    currency: 'XOF',
    phone_number: beneficiaryPhone,
    country_iso_code: beneficiaryIso,
    issuer_name: 'MTN MoMo',
    provider_transaction_id: 'MTN-2026-00789',
    status: 'Successful',
    created_by: SYSTEM_CREATED_BY,
    created_at: new Date(new Date(baseDate).getTime() + 35000).toISOString(),
  },
]

const makeLogs = (baseDate: string) => [
  {
    id: 'log-1',
    action: 'create' as const,
    loggable_type: 'Transaction' as const,
    loggable_id: undefined,
    user_id: 'system',
    user: SYSTEM_USER,
    created_at: baseDate,
  },
  {
    id: 'log-2',
    action: 'update' as const,
    loggable_type: 'Transaction' as const,
    loggable_id: undefined,
    user_id: 'system',
    user: SYSTEM_USER,
    created_at: new Date(new Date(baseDate).getTime() + 4000).toISOString(),
  },
  {
    id: 'log-3',
    action: 'update' as const,
    loggable_type: 'Provider' as const,
    loggable_id: undefined,
    user_id: 'system',
    user: SYSTEM_USER,
    created_at: new Date(new Date(baseDate).getTime() + 12000).toISOString(),
  },
  {
    id: 'log-4',
    action: 'relaunch' as const,
    loggable_type: 'Transaction' as const,
    loggable_id: undefined,
    user_id: 'system',
    user: SYSTEM_USER,
    created_at: new Date(new Date(baseDate).getTime() + 30000).toISOString(),
  },
  {
    id: 'log-5',
    action: 'update' as const,
    loggable_type: 'Transaction' as const,
    loggable_id: undefined,
    user_id: 'system',
    user: SYSTEM_USER,
    created_at: new Date(new Date(baseDate).getTime() + 45000).toISOString(),
  },
]

// ─── Flag URLs ────────────────────────────────────────────────────────────────

const FLAG = {
  SN: 'https://flagcdn.com/w20/sn.png',
  CI: 'https://flagcdn.com/w20/ci.png',
  BF: 'https://flagcdn.com/w20/bf.png',
  NE: 'https://flagcdn.com/w20/ne.png',
  ML: 'https://flagcdn.com/w20/ml.png',
  BJ: 'https://flagcdn.com/w20/bj.png',
  CA: 'https://flagcdn.com/w20/ca.png',
  CM: 'https://flagcdn.com/w20/cm.png',
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const UEMOA_TRANSACTIONS_MOCK: TransactionResponse[] = [
  {
    id: 'txn-001',
    payer_name: 'Mamadou Diallo',
    payer_phone: '+221 77 123 4567',
    payer_country_image_url: FLAG.SN,
    beneficiary_name: 'Koné Issa',
    beneficiary_phone: '+225 07 987 6543',
    beneficiary_country_image_url: FLAG.CI,
    currency: 'XOF',
    amount: 50000,
    fees: 250,
    payment_status: 'Successful',
    transfer_status: 'Successful',
    status: 'Successful',
    type: 'trensfert_argent',
    payer_provider: makeProvider('Orange Money', 'SN', 'Sénégal'),
    beneficiary_provider: makeProvider('MTN MoMo', 'CI', "Côte d'Ivoire"),
    user: makeUser('u1', 'Mamadou', 'Diallo', '+221771234567'),
    created_at: '2026-02-27T14:32:00',
    updated_at: '2026-02-27T14:32:00',
    logs: makeLogs('2026-02-27T14:32:00'),
    attempts: makeAttempts('txn-001', '2026-02-27T14:32:00', '+221 77 123 4567', 'SN', '+225 07 987 6543', 'CI'),
  },
  {
    id: 'txn-002',
    payer_name: 'Fatou Sow',
    payer_phone: '+221 78 234 5678',
    payer_country_image_url: FLAG.SN,
    beneficiary_name: 'Koudou Arnaud',
    beneficiary_phone: '+229 97 654 3210',
    beneficiary_country_image_url: FLAG.BJ,
    currency: 'XOF',
    amount: 25000,
    fees: 125,
    payment_status: 'Successful',
    transfer_status: 'Successful',
    status: 'Successful',
    type: 'trensfert_argent',
    payer_provider: makeProvider('Wave', 'SN', 'Sénégal'),
    beneficiary_provider: makeProvider('MTN MoMo', 'BJ', 'Bénin'),
    user: makeUser('u2', 'Fatou', 'Sow', '+221782345678'),
    created_at: '2026-02-27T14:15:00',
    updated_at: '2026-02-27T14:15:00',
    logs: [],
    attempts: [],
  },
  {
    id: 'txn-003',
    payer_name: 'Aminata Ouedraogo',
    payer_phone: '+226 76 111 2222',
    payer_country_image_url: FLAG.BF,
    beneficiary_name: 'Moussa Alfa',
    beneficiary_phone: '+227 96 333 4444',
    beneficiary_country_image_url: FLAG.NE,
    currency: 'XOF',
    amount: 35000,
    fees: 175,
    payment_status: 'Successful',
    transfer_status: 'Successful',
    status: 'Successful',
    type: 'trensfert_argent',
    payer_provider: makeProvider('Wave', 'BF', 'Burkina Faso'),
    beneficiary_provider: makeProvider('Airtel Money', 'NE', 'Niger'),
    user: makeUser('u3', 'Aminata', 'Ouedraogo', '+22676111222'),
    created_at: '2026-02-26T13:32:00',
    updated_at: '2026-02-26T13:32:00',
    logs: [],
    attempts: [],
  },
  {
    id: 'txn-004',
    payer_name: 'Abdoulaye Diop',
    payer_phone: '+221 77 111 2233',
    payer_country_image_url: FLAG.SN,
    beneficiary_name: 'Ngono Eric',
    beneficiary_phone: '+237 699 123 456',
    beneficiary_country_image_url: FLAG.CM,
    currency: 'XOF',
    amount: 200000,
    fees: 2500,
    payment_status: 'Successful',
    transfer_status: 'Successful',
    status: 'Successful',
    type: 'trensfert_argent',
    payer_provider: makeProvider('Wave', 'SN', 'Sénégal'),
    beneficiary_provider: makeProvider('MTN MoMo', 'CM', 'Cameroun'),
    user: makeUser('u4', 'Abdoulaye', 'Diop', '+221771112233'),
    created_at: '2026-02-27T11:45:00',
    updated_at: '2026-02-27T11:45:00',
    logs: [],
    attempts: [],
  },
  {
    id: 'txn-005',
    payer_name: 'Sekou Traore',
    payer_phone: '+223 76 777 8899',
    payer_country_image_url: FLAG.ML,
    beneficiary_name: 'Traoré Bakary',
    beneficiary_phone: '+226 66 345 678',
    beneficiary_country_image_url: FLAG.BF,
    currency: 'XOF',
    amount: 85000,
    fees: 1100,
    payment_status: 'Pending',
    transfer_status: 'Pending',
    status: 'Pending',
    type: 'trensfert_argent',
    payer_provider: makeProvider('Orange Money', 'ML', 'Mali'),
    beneficiary_provider: makeProvider('MTN MoMo', 'BF', 'Burkina Faso'),
    user: makeUser('u5', 'Sekou', 'Traore', '+223767778899'),
    created_at: '2026-02-26T16:20:00',
    updated_at: '2026-02-26T16:20:00',
    logs: [],
    attempts: [],
  },
  {
    id: 'txn-006',
    payer_name: 'Moustapha Seck',
    payer_phone: '+221 78 234 4567',
    payer_country_image_url: FLAG.SN,
    beneficiary_name: 'Jean-Paul Tremblay',
    beneficiary_phone: '+1 514 555 1234',
    beneficiary_country_image_url: FLAG.CA,
    currency: 'XOF',
    amount: 500000,
    fees: 7500,
    payment_status: 'Processing',
    transfer_status: 'Processing',
    status: 'Processing',
    type: 'trensfert_argent',
    payer_provider: makeProvider('Wave', 'SN', 'Sénégal'),
    beneficiary_provider: makeProvider('Interac', 'CA', 'Canada'),
    user: makeUser('u6', 'Moustapha', 'Seck', '+221782344567'),
    created_at: '2026-02-27T09:15:00',
    updated_at: '2026-02-27T09:15:00',
    logs: [],
    attempts: [],
  },
]

// ─── Mock Query Function ──────────────────────────────────────────────────────

export type TransactionUemoaFiltersPayload = {
  query?: string
  pagination: {
    page: number
    limit: number
    direction?: 'asc' | 'desc'
    order?: string
  }
  status?: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  state?: 'Pending' | 'Processing' | 'Waiting' | 'Successful' | 'Failed' | 'Refund'
  type?: string
  payerProvider?: string
  beneficiaryProvider?: string
  payerCountry?: string
  destinationZone?: string
  startDate?: Date
  endDate?: Date
}

const ZONE_COUNTRIES: Record<string, string[]> = {
  uemoa: ['SN', 'CI', 'ML', 'BF', 'NE', 'TG', 'BJ'],
  cemac: ['CM', 'GA', 'CG', 'TD', 'CF'],
  europe: ['FR', 'BE'],
  canada: ['CA'],
  maghreb: ['MA', 'TN', 'DZ', 'LY'],
}

export function getMockUemoaTransactions(
  filters: TransactionUemoaFiltersPayload,
): PostSearchTransactionResponseWeb {
  let filtered = [...UEMOA_TRANSACTIONS_MOCK]

  if (filters.status) {
    filtered = filtered.filter((t) => t.status === filters.status)
  }

  if (filters.state === 'Refund') {
    filtered = filtered.filter((t) => t.status === 'Failed')
  }

  if (filters.type && filters.type !== 'all') {
    filtered = filtered.filter((t) => t.type === filters.type)
  }

  if (filters.payerProvider && filters.payerProvider !== 'all') {
    filtered = filtered.filter((t) => t.payer_provider?.name === filters.payerProvider)
  }

  if (filters.beneficiaryProvider && filters.beneficiaryProvider !== 'all') {
    filtered = filtered.filter((t) => t.beneficiary_provider?.name === filters.beneficiaryProvider)
  }

  if (filters.payerCountry && filters.payerCountry !== 'all') {
    filtered = filtered.filter((t) => t.payer_provider?.country.iso_code === filters.payerCountry)
  }

  if (filters.destinationZone && filters.destinationZone !== 'all') {
    const zoneCountries = ZONE_COUNTRIES[filters.destinationZone] ?? []
    filtered = filtered.filter((t) =>
      zoneCountries.includes(t.beneficiary_provider?.country.iso_code ?? ''),
    )
  }

  if (filters.query) {
    const q = filters.query.toLowerCase()
    filtered = filtered.filter(
      (t) =>
        t.payer_name.toLowerCase().includes(q) ||
        t.payer_phone.includes(q) ||
        t.beneficiary_phone.includes(q),
    )
  }

  const { page, limit } = filters.pagination
  const start = (page - 1) * limit
  const paginated = filtered.slice(start, start + limit)

  return {
    items: paginated,
    metadata: {
      currentPage: page,
      maxPage: Math.ceil(filtered.length / limit) || 1,
      count: filtered.length,
      itemsPerPage: limit,
    },
  }
}
