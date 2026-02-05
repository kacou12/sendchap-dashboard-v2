import type { TransactionSearchDetailWeb } from '@/shared/types/transaction.types'

export type TransactionStatutUpdatePayload = {
  status?: string
  id?: string
}

export enum TransactionTypeEnum {
  TRENSFERT_ARGENT = 'trensfert_argent',
  ACHAT_CREDIT = 'achat_credit',
  GIFTCARD = 'giftcard',
  AWARD = 'award',
}
export enum RelaunchTransactionStatusEnum {
  RETRYING = 'retrying',
  RETRY_SUCCESS = 'retry_success',
  RETRY_FAILED = 'retry_failed',
  MANUAL_REVIEW = 'manual_review',
}

// export enum TransactionStatusEnum {
//   PENDING = 'Pending',
//   PROCESSING = 'Processing',
//   SUCCESS = 'Successful',
//   FAILED = 'Failed',
// }
export const TransactionStatusEnum = Object.freeze({
  PENDING: { value: 'Pending', name: 'En attente', color: '#FFF9C4', textColor: '#F57F17' },
  PROCESSING: { value: 'Processing', name: 'En cours', color: '#E1F5FE', textColor: '#0288D1' },
  SUCCESS: { value: 'Successful', name: 'Effectué', color: '#C8E6C9', textColor: '#388E3C' },
  FAILED: { value: 'Failed', name: 'Échec', color: '#FFCDD2', textColor: '#D32F2F' },
})

export type TransactionResponse = TransactionSearchDetailWeb & {}

export type TransactionReportResponse = {
  id: string
  report_type: 'collecte' | 'transfert'
  date: string
  status: string
  created_at: string
  updated_at: string
}
