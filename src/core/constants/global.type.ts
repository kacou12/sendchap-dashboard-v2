import type { PostSearchUserRequestWeb } from '@/features/usersManagement/services/user-type'
import type { PostSearchAccountVerificationRequestWeb } from '@/shared/types/accountVerification.types'
import type { PostSearchTransactionRequestWeb } from '@/shared/types/transaction.types'
import type { Pagination } from '@/shared/types/user.types'
// import type { PostSearchAccountVerificationRequestWeb } from '@/types/accountVerification.types'
// import type { PostSearchTransactionRequestWeb } from '@/types/transaction.types'
// import type { PostSearchUserRequestWeb } from './users/user-type'

export type DefaultFiltersPayload = {
  q?: string
  page: number
  country_id?: string
  dates?: Date[]
  limit?: number
}
export type DefaultFiltersRequest = {
  q?: string
  page?: number
  country_id?: string
  start_date?: string
  end_date?: string
}
export type DefaultFiltersPayloadV2 = {
  query?: string
  pagination: PaginationRequest
  country_id?: string
}
//PostSearchUserRequestWeb
export type UserFiltersPayload = PostSearchUserRequestWeb & {
  query?: string
  pagination: PaginationRequest
  country_id: string
  active?: boolean
  has_pin?: boolean
  profile_completed?: boolean
  phone_verified?: boolean
}

export type PaginationRequest = Pagination & {
  /**
   * The max number of elements to get
   */
  limit: number
  /**
   * The current page number
   */
  page: number
  /**
   * The order to use
   */
  order?:
    | 'id'
    | 'created_at'
    | 'last_login'
    | 'verification_status'
    | 'phone'
    | 'email'
    | 'firstname'
    | 'lastname'
    | 'fullname'
    | 'active'
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc'
  //@ts-ignore
  //[k: string]: any
}

// export type OperationLogFiltersPayload = {
//   trace_id?: string
//   user_email?: string
//   user_phone?: string
//   method?: string
//   path?: string
//   status?: number
//   start_date?: string
//   end_date?: string
//   page?: number
//   limit?: number
// }

export type TransactionFiltersPayload = PostSearchTransactionRequestWeb & {
  state?: 'Processing' | 'Waiting' | 'Refund' | 'Completed'
}
export type TransactionExportFiltersPayload = TransactionFiltersPayload & {
  selected_headers?: string[]
  start_date?: string
  end_date?: string
}

export type OperationLogFiltersPayload = DefaultFiltersPayload & {
  trace_id?: string
  user_email?: string
  user_phone?: string
  method?: string
  path?: string
  status?: number
  dates?: [Date, Date]
  // start_date?: string
  // end_date?: string
  page?: number
  limit?: number
}
export type NotificationFiltersPayload = DefaultFiltersPayload & {
  countries?: string[]
}

export type DashboardFiltersPayload = {
  country_iso_code?: string
  country_id?: string
  dates?: Date[]
  period?: 'today' | 'yesterday' | 'week' | 'month' | 'custom' | undefined
}
export type DashboardFiltersRequest = {
  country_id?: string
  start_date?: string
  end_date?: string
  period?: 'today' | 'yesterday' | 'week' | 'month' | 'custom' | undefined
}

export type DocumentFile = {
  id: string
  x_id: string
  filepath: string
  public_id: string
  file_type: string
  description: string
  created_at: string
  updated_at: string
  account_verification_request_id: string
}

export type UserVerificationFiltersPayload = PostSearchAccountVerificationRequestWeb & {
  // /**
  //  * A string to search for verification requests
  //  */
  // query?: string
  // pagination: AccountVerificationPagination
  // /**
  //  * Start date for filtering verification requests
  //  */
  // start_date?: string
  // /**
  //  * End date for filtering verification requests
  //  */
  // end_date?: string
  // /**
  //  * Verification request status
  //  */
  // status?: 'in_progress' | 'verified' | 'unverified' | 'refused'
  // /**
  //  * Document type
  //  */
  // document_type?: 'cni' | 'passport' | 'driving_license'
  // /**
  //  * Country ID to filter verification requests
  //  */
  // country_id?: string
}

export type AccountVerificationPagination = {
  /**
   * The max number of elements to get
   */
  limit: number
  /**
   * Page number for pagination
   */
  page: number
  /**
   * The order to use
   */
  order?: 'created_at' | 'name' | 'document_type' | 'status'
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc'
  //@ts-ignore
  //[k: string]: any
}
export type GiftCardFiltersPayload = TransactionFiltersPayload & {}
export type GiftCardFiltersStatusPayload = DefaultFiltersPayload & {
  country_iso_code?: string
  start_date: string
  end_date: string
}
export type GiftCardStatsFiltersPayload = {
  country_iso_code?: string
  dates?: Date[]
}

export type GiftCardFiltersRequest = GiftCardFiltersPayload & {
  start_date: string
  end_date: string
}

// export type UserVerificationFiltersRequest = PostSearchAccountVerificationRequestWeb   & {
//   typeDoc?: string
//   country_id?: string
//   status?: string
//   startDate: string
//   endDate: string
// }
