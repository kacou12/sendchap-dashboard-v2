import type { ProviderDetail, TransactionSearchDetailWeb } from '@/shared/types/transaction.types'

export type TransactionStatutUpdatePayload = {
  status?: string
  transaction_id?: string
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

export type TransactionResponse = TransactionSearchDetailWeb & {
  attempts: Attempt[]
}

//TransactionAttemptDetailsWeb
export interface Attempt {
  amount: number
  country_iso_code: string
  created_at: string
  created_by: CreatedBy
  currency: string
  fees: number
  id: string
  issuer_name: string
  operation: string
  phone_number: string
  provider?: ProviderDetail
  provider_transaction_id: string
  status: string
  failed_reason?: string
  transaction_id: string
}

export interface CreatedBy {
  avatar: string
  email: string
  firstname: string
  id: string
  lastname: string
  phone: string
}

// PostRelunchTransactionRequest
export type RelaunchTransactionPayload = {
  transactionId: string
  country_iso_code?: string
  provider_id?: string
  issuerName?: string
  phoneNumber?: string
}

export type CreateDailyTransactionExportResponse = {
  export_id: string
  status: string
}
export type CreateDailyTransactionExportPayload = {
  start_date: string
  end_date: string
}

export type GetExportStatusResponse = {
  collect_url: string
  date: string
  status: string
  total_rows: number
  transfer_url: string
  triggered_by: string
}

export type GetExportStatusPayload = {
  // date in YYYY-MM-DD format
  date: string
}

export type TransactionReportResponse = {
  exports: TransactionExportLine[]
  limit: number
  page: number
  total: number
}

export interface TransactionExportLine {
  collect_url: string
  created_at: string
  date: string
  id: string
  total_rows: number
  status: 'completed' | 'failed' | 'processing'
  transfer_url: string
}
