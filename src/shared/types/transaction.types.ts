/**
 * Statistics for the last 12 months
 */
export interface GetLast12MonthStats {
  /**
   * Account verification items list
   */
  items?: TransactionMonthlyStats[]
  // [k: string]: any
}
export interface TransactionMonthlyStats {
  /**
   * Year of the statistics
   */
  year: number
  /**
   * Month of the statistics (1-12)
   */
  month: number
  /**
   * Total collect amount for the month
   */
  collect_amount: number
  /**
   * Total transfer amount for the month
   */
  transfer_amount: number
  /**
   * Total gift card amount for the month
   */
  gift_card_amount: number
  /**
   * Total profit amount for the month
   */
  profit_amount: number
  /**
   * Total airtime amount for the month
   */
  airtime_amount: number
  /**
   * Country ID
   */
  country_id: string
  // [k: string]: any
}

export interface GetUserTransactionGroupedByMonth {
  /**
   * Grouped by month
   */
  items: {
    /**
     * List of available months
     */
    months: string[]
    /**
     * Transactions of the selected month
     */
    transactions: TransactionDetailMobile[]
    /**
     * Currently selected month
     */
    selectedMonth: string
    // [k: string]: any
  }
  /**
   * Has next page
   */
  hasNext: boolean
  /**
   * Total number of transactions
   */
  total: number
  // [k: string]: any
}
export interface TransactionDetailMobile {
  /**
   * Transaction id
   */
  id: string
  /**
   * Transaction reference
   */
  reference: string
  /**
   * Transaction type
   */
  type: 'achat_credit' | 'trensfert_argent' | 'giftcard' | 'award'
  /**
   * Payer name
   */
  payer_name: string
  /**
   * Transaction amount
   */
  amount: number
  /**
   * Transaction fees
   */
  fees: number
  /**
   * Transaction payment status
   */
  payment_status: string
  /**
   * Transaction transfer status
   */
  transfer_status: string
  /**
   * Payment transaction id
   */
  payment_transaction_id?: string
  /**
   * Transfer transaction id
   */
  transfer_transaction_id?: string
  /**
   * Transaction status
   */
  status: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  beneficiary_provider?: ProviderDetail
  payer_provider: ProviderDetail1
  giftcard?: TransactionGiftcard
  /**
   * Payer country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  payer_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Beneficiary country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  beneficiary_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * User id
   */
  user_id: string
  /**
   * Payer phone number
   */
  payer_phone: string
  /**
   * Beneficiary phone number
   */
  beneficiary_phone?: string
  /**
   * Payment URL
   */
  payment_url?: string
  /**
   * Transaction created at
   */
  created_at: string
  /**
   * Transaction updated at
   */
  updated_at: string
  /**
   * Transaction currency
   */
  currency: string
  /**
   * Payer provider id
   */
  payer_provider_id: string
  /**
   * Beneficiary provider id
   */
  beneficiary_provider_id?: string
  /**
   * Cashout fees
   */
  cashout_fees: number
  /**
   * Cashin fees
   */
  cashin_fees: number
  /**
   * Whether payer pays fees
   */
  payer_pays_fees: boolean
  // [k: string]: any
}
/**
 * Beneficiary provider information
 */
export interface ProviderDetail {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // [k: string]: any
}
export interface TransactionCountry {
  /**
   * Country id
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Country code
   */
  code: string
  /**
   * Country iso code
   */
  iso_code: string
  /**
   * Country phone number length
   */
  phonenumber_length: number
  /**
   * Country flag image (URL or path)
   */
  flag?: string
  // [k: string]: any
}
/**
 * Payer provider information
 */
export interface ProviderDetail1 {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // [k: string]: any
}
export interface TransactionGiftcard {
  /**
   * Giftcard id
   */
  id: string
  /**
   * Giftcard brand
   */
  brand: string
  /**
   * Giftcard image URL
   */
  image_url: string
  /**
   * Giftcard product
   */
  product: string
  /**
   * Giftcard price in CFA
   */
  price_in_cfa: number
  /**
   * Order reference
   */
  order_reference?: string
  /**
   * Giftcard code
   */
  code?: string
  /**
   * Giftcard serial
   */
  serial?: string
  /**
   * Giftcard purchase price
   */
  purchase_price: number
  /**
   * Giftcard created at
   */
  created_at: string
  /**
   * Giftcard updated at
   */
  updated_at: string
  // [k: string]: any
}

export interface GetTransactionResponseMobile {
  /**
   * Transactions list
   */
  items: TransactionDetailMobile[]
  /**
   * Has next page
   */
  hasNext: boolean
  // [k: string]: any
}
export interface TransactionDetailMobile {
  /**
   * Transaction id
   */
  id: string
  /**
   * Transaction reference
   */
  reference: string
  /**
   * Transaction type
   */
  type: 'achat_credit' | 'trensfert_argent' | 'giftcard' | 'award'
  /**
   * Payer name
   */
  payer_name: string
  /**
   * Transaction amount
   */
  amount: number
  /**
   * Transaction fees
   */
  fees: number
  /**
   * Transaction payment status
   */
  payment_status: string
  /**
   * Transaction transfer status
   */
  transfer_status: string
  /**
   * Payment transaction id
   */
  payment_transaction_id?: string
  /**
   * Transfer transaction id
   */
  transfer_transaction_id?: string
  /**
   * Transaction status
   */
  status: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  beneficiary_provider?: ProviderDetail
  payer_provider: ProviderDetail1
  giftcard?: TransactionGiftcard
  /**
   * Payer country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  payer_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Beneficiary country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  beneficiary_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * User id
   */
  user_id: string
  /**
   * Payer phone number
   */
  payer_phone: string
  /**
   * Beneficiary phone number
   */
  beneficiary_phone?: string
  /**
   * Payment URL
   */
  payment_url?: string
  /**
   * Transaction created at
   */
  created_at: string
  /**
   * Transaction updated at
   */
  updated_at: string
  /**
   * Transaction currency
   */
  currency: string
  /**
   * Payer provider id
   */
  payer_provider_id: string
  /**
   * Beneficiary provider id
   */
  beneficiary_provider_id?: string
  /**
   * Cashout fees
   */
  cashout_fees: number
  /**
   * Cashin fees
   */
  cashin_fees: number
  /**
   * Whether payer pays fees
   */
  payer_pays_fees: boolean
  // [k: string]: any
}
/**
 * Beneficiary provider information
 */
export interface ProviderDetail {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // [k: string]: any
}
export interface TransactionCountry {
  /**
   * Country id
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Country code
   */
  code: string
  /**
   * Country iso code
   */
  iso_code: string
  /**
   * Country phone number length
   */
  phonenumber_length: number
  /**
   * Country flag image (URL or path)
   */
  flag?: string
  // // [k: string]: any
}
/**
 * Payer provider information
 */
export interface ProviderDetail1 {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // [k: string]: any
}
export interface TransactionGiftcard {
  /**
   * Giftcard id
   */
  id: string
  /**
   * Giftcard brand
   */
  brand: string
  /**
   * Giftcard image URL
   */
  image_url: string
  /**
   * Giftcard product
   */
  product: string
  /**
   * Giftcard price in CFA
   */
  price_in_cfa: number
  /**
   * Order reference
   */
  order_reference?: string
  /**
   * Giftcard code
   */
  code?: string
  /**
   * Giftcard serial
   */
  serial?: string
  /**
   * Giftcard purchase price
   */
  purchase_price: number
  /**
   * Giftcard created at
   */
  created_at: string
  /**
   * Giftcard updated at
   */
  updated_at: string
  // [k: string]: any
}

export interface GetTransactionSummaryResponseWeb {
  /**
   * Total revenue from money transfers
   */
  mobile_money_revenue: number
  /**
   * Total profit from money transfers
   */
  mobile_money_profit: number
  /**
   * Total commission from money transfers
   */
  mobile_money_commission: number
  /**
   * Total revenue from giftcard transactions
   */
  giftcard_revenue: number
  /**
   * Total revenue from airtime transactions
   */
  airtime_revenue: number
  // [k: string]: any
}

export interface GetUserTransaactionLimitResponse {
  /**
   * Montant total des transactions effectuées ce mois
   */
  current_month_total_amount: number
  /**
   * Montant total des transactions effectuées aujourd'hui
   */
  today_total_amount: number
  /**
   * Plafond quotidien autorisé pour l'utilisateur
   */
  daily_limit: number
  /**
   * Plafond mensuel autorisé pour l'utilisateur
   */
  monthly_limit: number
  // [k: string]: any
}

export type PayerCreditCardTransactionPayload = {
  /**
   * Saved payer credit card identifier (token)
   */
  id?: string
  /**
   * Credit card number
   */
  number?: string
  /**
   * Credit card CVC
   */
  verification_value?: string
  /**
   * Credit card holder name
   */
  holder?: string
  /**
   * Credit card expiration month
   */
  exp_month?: string
  /**
   * Credit card expiration year
   */
  exp_year?: string
  // [k: string]: any
} & {
  // [k: string]: any
}

export interface PostProcessTransactionRequestMobile {
  /**
   * Transaction amount
   */
  amount: number
  /**
   * Transaction type
   */
  type: 'achat_credit' | 'trensfert_argent' | 'giftcard' | 'award'
  /**
   * Beneficiary name
   */
  beneficiary_name: string
  /**
   * Beneficiary phone number
   */
  beneficiary_phone: string
  /**
   * Beneficiary ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  beneficiary_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Payer name
   */
  payer_name: string
  /**
   * Payer phone number
   */
  payer_phone: string
  /**
   * Payer ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  payer_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Payer provider id
   */
  payer_provider_id: string
  /**
   * Beneficiary provider id
   */
  beneficiary_provider_id?: string
  /**
   * Is payer pay fees
   */
  payer_pays_fees: boolean
  /**
   * OTP code if required
   */
  otp_code?: string
  gift_card_order?: ProcessTransactionGiftcard
  credit_card?: PayerCreditCardTransactionPayload
  // [k: string]: any
}
export interface ProcessTransactionGiftcard {
  /**
   * Giftcard brand
   */
  brand: string
  /**
   * Giftcard image URL
   */
  image_url: string
  /**
   * Giftcard product
   */
  product: string
  /**
   * Giftcard purchase price
   */
  purchase_price: number
  // [k: string]: any
}

export interface PostRelunchTransactionResponseWeb {
  /**
   * Transaction id
   */
  id: string
  /**
   * Transaction custom sendchap id
   */
  x_id: string
  /**
   * Transaction type
   */
  type: 'achat_credit' | 'trensfert_argent' | 'giftcard' | 'award'
  /**
   * Payer name
   */
  payer_name: string
  /**
   * Transaction amount
   */
  amount: number
  /**
   * Transaction fees
   */
  fees: number
  /**
   * Transaction payment status
   */
  payment_status: string
  /**
   * Transaction transfer status
   */
  transfer_status: string
  /**
   * Payment transaction id
   */
  payment_transaction_id?: string
  /**
   * Transfer transaction id
   */
  transfer_transaction_id?: string
  /**
   * Transaction status
   */
  status: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  beneficiary_provider: ProviderDetail
  payer_provider: ProviderDetail1
  giftcard?: TransactionGiftcard
  /**
   * Payer country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  payer_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Beneficiary country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  beneficiary_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Transaction created at
   */
  created_at: string
  /**
   * Transaction updated at
   */
  updated_at: string
  // [k: string]: any
}
/**
 * Beneficiary provider information
 */
export interface ProviderDetail {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // // [k: string]: any
}
export interface TransactionCountry {
  /**
   * Country id
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Country code
   */
  code: string
  /**
   * Country iso code
   */
  iso_code: string
  /**
   * Country phone number length
   */
  phonenumber_length: number
  /**
   * Country flag image (URL or path)
   */
  flag?: string
  // // [k: string]: any
}
/**
 * Payer provider information
 */
export interface ProviderDetail1 {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // // [k: string]: any
}
export interface TransactionGiftcard {
  /**
   * Giftcard id
   */
  id: string
  /**
   * Giftcard brand
   */
  brand: string
  /**
   * Giftcard image URL
   */
  image_url: string
  /**
   * Giftcard product
   */
  product: string
  /**
   * Giftcard price in CFA
   */
  price_in_cfa: number
  /**
   * Order reference
   */
  order_reference?: string
  /**
   * Giftcard code
   */
  code?: string
  /**
   * Giftcard serial
   */
  serial?: string
  /**
   * Giftcard purchase price
   */
  purchase_price: number
  /**
   * Giftcard created at
   */
  created_at: string
  /**
   * Giftcard updated at
   */
  updated_at: string
  // // [k: string]: any
}

export interface PostSearchTransactionRequestWeb {
  /**
   * A string to search for transaction
   */
  query?: string
  pagination: Pagination
  /**
   * Payer country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  payer_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Beneficiary country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  beneficiary_country_iso_code?: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  payment_status?: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  transfer_status?: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  status?: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  /**
   * Global transaction state
   */
  state?: 'Pending' | 'Processing' | 'Waiting' | 'Successful' | 'Failed' | 'Refund'
  type?: 'trensfert_argent' | 'achat_credit' | 'giftcard' | 'award' | 'airtime'
  /**
   * Payer provider id
   */
  payer_provider_id?: string
  /**
   * Beneficiary provider id
   */
  beneficiary_provider_id?: string
  /**
   * Start date for filtering transactions
   */
  start_date?: string
  /**
   * End date for filtering transactions
   */
  end_date?: string
  /**
   * User id for filtering transactions
   */
  user_id?: string
  // [k: string]: any
}
/**
 * A pagination object to get paginated results
 */
export interface Pagination {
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
    | 'active'
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc'
  // [k: string]: any
}

export interface PostSearchTransactionResponseWeb {
  /**
   * Transactions list
   */
  items: TransactionSearchDetailWeb[]
  metadata: Metadata
  // [k: string]: any
}
export interface TransactionSearchDetailWeb {
  /**
   * Transaction id
   */
  id: string
  /**
   * Payer phone number
   */
  payer_phone: string
  /**
   * Beneficiary phone number
   */
  beneficiary_phone: string
  /**
   * Beneficiary name
   */
  beneficiary_name: string
  /**
   * Payer name
   */
  payer_name: string
  /**
   * Transaction currency
   */
  currency?: string
  /**
   * Transaction amount
   */
  amount: number
  /**
   * Transaction fees
   */
  fees: number
  /**
   * Transaction payment status
   */
  payment_status: string
  user: TransactionUserDetails
  /**
   * Transaction transfer status
   */
  transfer_status: string
  /**
   * Payment transaction id
   */
  payment_transaction_id?: string
  /**
   * Transfer transaction id
   */
  transfer_transaction_id?: string
  /**
   * Transaction status
   */
  status: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  /**
   * Transaction type
   */
  type:
    | 'trensfert_argent'
    | 'achat_credit'
    | 'giftcard'
    | 'award'
    | 'airtime'
    | 'cross_border_remittance'
  /**
   * Payer country image URL
   */
  payer_country_image_url: string
  /**
   * Beneficiary country image URL
   */
  beneficiary_country_image_url: string
  beneficiary_provider?: ProviderDetail
  payer_provider?: ProviderDetail1
  giftcard?: TransactionGiftcard
  /**
   * Transaction created at
   */
  created_at: string
  /**
   * Transaction updated at
   */
  updated_at: string
  /**
   * Failed reason
   */
  failed_reason?: string
  /**
   * Retrying status
   */
  retrying_status?: 'retrying' | 'retry_success' | 'retry_failed' | 'manual_review'
  logs: TransactionLogDetailsWeb[]
  // [k: string]: any
}
/**
 * Transaction user information
 */
export interface TransactionUserDetails {
  /**
   * User id
   */
  id: string
  /**
   * User firstname
   */
  firstname: string
  /**
   * User lastname
   */
  lastname: string
  /**
   * Email
   */
  email: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number (digits only)
   */
  phone: string
  // [k: string]: any
}
/**
 * Beneficiary provider information
 */
export interface ProviderDetail {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // // [k: string]: any
}
export interface TransactionCountry {
  /**
   * Country id
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Country code
   */
  code: string
  /**
   * Country iso code
   */
  iso_code: string
  /**
   * Country phone number length
   */
  phonenumber_length: number
  /**
   * Country flag image (URL or path)
   */
  flag?: string
  // // [k: string]: any
}
/**
 * Payer provider information
 */
export interface ProviderDetail1 {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // // [k: string]: any
}
export interface TransactionGiftcard {
  /**
   * Giftcard id
   */
  id: string
  /**
   * Giftcard brand
   */
  brand: string
  /**
   * Giftcard image URL
   */
  image_url: string
  /**
   * Giftcard product
   */
  product: string
  /**
   * Giftcard price in CFA
   */
  price_in_cfa: number
  /**
   * Order reference
   */
  order_reference?: string
  /**
   * Giftcard code
   */
  code?: string
  /**
   * Giftcard serial
   */
  serial?: string
  /**
   * Giftcard purchase price
   */
  purchase_price: number
  /**
   * Giftcard created at
   */
  created_at: string
  /**
   * Giftcard updated at
   */
  updated_at: string
  // // [k: string]: any
}
export interface TransactionLogDetailsWeb {
  /**
   * Log id
   */
  id: string
  /**
   * Log action
   */
  action: 'create' | 'update' | 'delete' | 'relaunch'
  /**
   * Loggable id
   */
  loggable_id?: string
  /**
   * Loggable type
   */
  loggable_type: 'Transaction' | 'User' | 'Country' | 'Provider' | 'GiftCard'
  /**
   * User id for filtering transactions
   */
  user_id: string
  user: TransactionUserDetails1
  /**
   * Created at
   */
  created_at: string
  // [k: string]: any
}
/**
 * Transaction user information
 */
export interface TransactionUserDetails1 {
  /**
   * User id
   */
  id: string
  /**
   * User firstname
   */
  firstname: string
  /**
   * User lastname
   */
  lastname: string
  /**
   * Email
   */
  email: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number (digits only)
   */
  phone: string
  // [k: string]: any
}
/**
 * A metadata object to get pagination info about the response
 */
export interface Metadata {
  /**
   * The current page number
   */
  currentPage: number
  /**
   * The highest page number you can ask for
   */
  maxPage: number
  /**
   * The total number of objects
   */
  count: number
  /**
   * The number of items per page
   */
  itemsPerPage: number
  // [k: string]: any
}

export interface PutUpdateTransactionStatusRequestWeb {
  /**
   * Transaction status (enum côté serveur)
   */
  status: 'Successful' | 'Failed'
  // [k: string]: any
}

export interface PutUpdateTransactionStatusResponseWeb {
  /**
   * Transaction id
   */
  id: string
  /**
   * Transaction custom sendchap id
   */
  x_id: string
  /**
   * Transaction type
   */
  type: 'achat_credit' | 'trensfert_argent' | 'giftcard' | 'award'
  /**
   * Payer name
   */
  payer_name: string
  /**
   * Transaction amount
   */
  amount: number
  /**
   * Transaction fees
   */
  fees: number
  /**
   * Transaction payment status
   */
  payment_status: string
  /**
   * Transaction transfer status
   */
  transfer_status: string
  /**
   * Payment transaction id
   */
  payment_transaction_id?: string
  /**
   * Transfer transaction id
   */
  transfer_transaction_id?: string
  /**
   * Transaction status
   */
  status: 'Pending' | 'Processing' | 'Successful' | 'Failed'
  beneficiary_provider?: ProviderDetail
  payer_provider: ProviderDetail1
  giftcard?: TransactionGiftcard
  /**
   * Payer country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  payer_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Beneficiary country ISO code one of the following: BJ, SN, TG, ML, CI, BF
   */
  beneficiary_country_iso_code: 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
  /**
   * Transaction created at
   */
  created_at: string
  /**
   * Transaction updated at
   */
  updated_at: string
  // [k: string]: any
}
/**
 * Beneficiary provider information
 */
export interface ProviderDetail {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // // [k: string]: any
}
export interface TransactionCountry {
  /**
   * Country id
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Country code
   */
  code: string
  /**
   * Country iso code
   */
  iso_code: string
  /**
   * Country phone number length
   */
  phonenumber_length: number
  /**
   * Country flag image (URL or path)
   */
  flag?: string
  // [k: string]: any
}
/**
 * Payer provider information
 */
export interface ProviderDetail1 {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider custom sendchap id
   */
  x_id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Country id
   */
  country_id: string
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
  /**
   * Provider updated at
   */
  updated_at: string
  // [k: string]: any
}
export interface TransactionGiftcard {
  /**
   * Giftcard id
   */
  id: string
  /**
   * Giftcard brand
   */
  brand: string
  /**
   * Giftcard image URL
   */
  image_url: string
  /**
   * Giftcard product
   */
  product: string
  /**
   * Giftcard price in CFA
   */
  price_in_cfa: number
  /**
   * Order reference
   */
  order_reference?: string
  /**
   * Giftcard code
   */
  code?: string
  /**
   * Giftcard serial
   */
  serial?: string
  /**
   * Giftcard purchase price
   */
  purchase_price: number
  /**
   * Giftcard created at
   */
  created_at: string
  /**
   * Giftcard updated at
   */
  updated_at: string
  // [k: string]: any
}
