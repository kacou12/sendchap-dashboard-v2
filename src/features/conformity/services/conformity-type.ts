export type KycStatus = 'pending' | 'in_review' | 'approved' | 'rejected'
export type AmlSeverity = 'low' | 'medium' | 'high' | 'critical'
export type AmlAction = 'block' | 'investigate' | 'clear' | 'report'

export interface KycDocument {
  type: string
  label: string
}

export interface KycVerification {
  id: string
  user_name: string
  user_phone: string
  country_iso: string
  type: string
  status: KycStatus
  date: string
  documents: KycDocument[]
}

export interface AmlAlert {
  id: string
  user_name: string
  user_phone: string
  country_iso: string
  description: string
  date: string
  severity: AmlSeverity
  amount: number
}

export const KYC_STATUS_CONFIG: Record<
  KycStatus,
  { label: string; color: string; textColor: string; border: string }
> = {
  pending: {
    label: 'En attente',
    color: '#FEF1E8',
    textColor: '#ff6900',
    border: '#FCDFCD',
  },
  in_review: {
    label: 'En revue',
    color: '#EDE9FE',
    textColor: '#7C3AED',
    border: '#DDD6FE',
  },
  approved: {
    label: 'Approuvé',
    color: '#E9F9F3',
    textColor: '#00bc7d',
    border: '#D1EEE4',
  },
  rejected: {
    label: 'Rejeté',
    color: '#FFCDD2',
    textColor: '#D32F2F',
    border: '#FF9E80',
  },
}

export const AML_SEVERITY_CONFIG: Record<
  AmlSeverity,
  { label: string; color: string; textColor: string; borderColor: string }
> = {
  low: {
    label: 'Faible',
    color: '#E9F9F3',
    textColor: '#00bc7d',
    borderColor: '#00bc7d',
  },
  medium: {
    label: 'Moyen',
    color: '#FEF1E8',
    textColor: '#ff6900',
    borderColor: '#ff6900',
  },
  high: {
    label: 'Elevé',
    color: '#FFF3E0',
    textColor: '#E65100',
    borderColor: '#E65100',
  },
  critical: {
    label: 'Critique',
    color: '#FFCDD2',
    textColor: '#D32F2F',
    borderColor: '#D32F2F',
  },
}

export const AML_ACTIONS: { name: string; value: AmlAction }[] = [
  { name: 'Bloquer le compte', value: 'block' },
  { name: 'Ouvrir une enquête', value: 'investigate' },
  { name: 'Lever la suspicion', value: 'clear' },
  { name: 'Signaler aux autorités', value: 'report' },
]

// ─── Filter payloads ──────────────────────────────────────────────────────────

export interface KycFiltersPayload {
  query?: string
  status?: KycStatus
  pagination: { page: number; limit: number }
}

export interface AmlFiltersPayload {
  query?: string
  severity?: AmlSeverity
  pagination: { page: number; limit: number }
}

export interface ConformityListResponse<T> {
  items: T[]
  metadata: { count: number }
}
