export interface AccountVerificationDetail {
  /**
   * Account verification id
   */
  id: string
  /**
   * Account verification custom sendchap id
   */
  x_id: string
  /**
   * Account verification document type
   */
  document_type?: 'cni' | 'passport'
  /**
   * Account verification status
   */
  status: 'in_progress' | 'verified' | 'unverified' | 'refused'
  /**
   * Account verification reason
   */
  reason?: string
  /**
   * Account verification message
   */
  message: string
  /**
   * Account verification created at
   */
  created_at: string
  user?: AccountVerificationUserDetail
  /**
   * Account verification files URLs
   */
  files_urls?: string[]
  // [k: string]: any;
}
/**
 * Account verification user
 */
export interface AccountVerificationUserDetail {
  /**
   * User id
   */
  id: string
  /**
   * User custom sendchap id
   */
  x_id: string
  /**
   * User firstname
   */
  firstname?: string
  /**
   * User lastname
   */
  lastname?: string
  /**
   * Email
   */
  email?: string
  /**
   * Is user account active
   */
  active?: boolean
  /**
   * User birthdate
   */
  birthdate?: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Country id
   */
  country_id: string
  /**
   * Verification status
   */
  verification_status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Created at
   */
  created_at: string
  // [k: string]: any;
}

export interface AccountVerificationStatsResponse {
  /**
   * Total number of in progress verification requests
   */
  in_progress_count: number
  /**
   * Number of verified verification requests
   */
  verified_count: number
  /**
   * Number of unverified verification requests
   */
  unverified_count: number
  /**
   * Number of refused verification requests
   */
  refused_count: number
  // [k: string]: any;
}

export interface AccountVerificationUserDetail {
  /**
   * User id
   */
  id: string
  /**
   * User custom sendchap id
   */
  x_id: string
  /**
   * User firstname
   */
  firstname?: string
  /**
   * User lastname
   */
  lastname?: string
  /**
   * Email
   */
  email?: string
  /**
   * Is user account active
   */
  active?: boolean
  /**
   * User birthdate
   */
  birthdate?: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Country id
   */
  country_id: string
  /**
   * Verification status
   */
  verification_status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Created at
   */
  created_at: string
  // [k: string]: any;
}

export interface AmountAndFees {
  /**
   * Total transfer amount (required)
   */
  payment_amount: number
  /**
   * Amount before conversion (required)
   */
  original_amount: number
  /**
   * Exchange rate applied. (required)
   */
  rate: number
  /**
   * Currency of the sender. (required)
   */
  payer_currency_code: string
  /**
   * Currency of the receiver. (required)
   */
  payment_currency_code: string
  // [k: string]: any;
}

export interface ID {
  /**
   * ID type (required)
   */
  id_type:
    | 0
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
  /**
   * ID copy (required)
   */
  id_copy: boolean
  /**
   * ID number (required)
   */
  id_no: string
  /**
   * Authority (required)
   */
  authority: string
  /**
   * Issued country code (required)
   */
  issued_country_code: string
  /**
   * ID issued date (required)
   */
  id_issued_date: string
  /**
   * ID expiration date (required)
   */
  id_expiration_date: string
  // [k: string]: any;
}

export interface PayerNetworkResult {
  /**
   * Payer branch ID
   */
  payer_branch_id: number
  /**
   * Payer branch name
   */
  payer_branch_name: string
  /**
   * Address line 1
   */
  address_1: string
  /**
   * Address line 2
   */
  address_2: string
  /**
   * City name
   */
  city_name: string
  /**
   * State code
   */
  state_code: string
  /**
   * Country code
   */
  country_code: string
  /**
   * Phone number
   */
  phone_number: string
  /**
   * Pay all cities
   */
  pay_all_cities: boolean
  /**
   * Has locations
   */
  has_locations: boolean
  /**
   * List of payment types
   */
  payment_types: number[]
  /**
   * List of currencies
   */
  currencies: string[]
  // [k: string]: any;
}

export interface Person {
  /**
   * First name (required)
   */
  first_name: string
  /**
   * Last name (required)
   */
  last_name: string
  /**
   * Address line 1 (required)
   */
  address1: string
  /**
   * Country code (required)
   */
  country_code: string
  /**
   * City name (required)
   */
  city_name: string
  /**
   * Zip code (required)
   */
  zip_code: string
  /**
   * Date of birth (required)
   */
  dob: string
  /**
   * Middle name
   */
  middle_name?: string
  /**
   * Second last name
   */
  second_last_name?: string
  /**
   * State name
   */
  state_name?: string
  /**
   * Phone number
   */
  phone_number?: string
  /**
   * Primary phone number
   */
  primary_phone_number?: string
  /**
   * Phone number country code
   */
  phone_number_country_code?: string
  /**
   * Email address
   */
  email?: string
  /**
   * Sex (M for Male, F for Female)
   */
  sex?: 'M' | 'F'
  /**
   * Birth city name
   */
  birth_city_name?: string
  /**
   * Birth country code
   */
  birth_country_code?: string
  /**
   * Citizenship country code
   */
  citizenship_country_code?: string
  /**
   * Agency reference
   */
  agency_reference?: string
  /**
   * Profession ID
   */
  profession_id?: number
  /**
   * PEP type ID
   */
  pep_type_id?: number
  /**
   * Sender type ID
   */
  sender_type_id?: number
  /**
   * Relationship to sender ID
   */
  relationship_to_sender_id?: number
  /**
   * List of IDs
   */
  ids: ID[]
  // [k: string]: any;
}
export interface ID {
  /**
   * ID type (required)
   */
  id_type:
    | 0
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
  /**
   * ID copy (required)
   */
  id_copy: boolean
  /**
   * ID number (required)
   */
  id_no: string
  /**
   * Authority (required)
   */
  authority: string
  /**
   * Issued country code (required)
   */
  issued_country_code: string
  /**
   * ID issued date (required)
   */
  id_issued_date: string
  /**
   * ID expiration date (required)
   */
  id_expiration_date: string
  // [k: string]: any;
}

export interface RatesAndFeesResult {
  /**
   * Country code
   */
  country_code: string
  /**
   * Country name
   */
  country_name: string
  /**
   * Payer ID
   */
  payer_id: number
  /**
   * Payer name
   */
  payer_name: string
  /**
   * Payer branch ID
   */
  payer_branch_id: number
  /**
   * Payer branch name
   */
  payer_branch_name: string
  /**
   * Currency code
   */
  currency_code: string
  /**
   * Currency type name
   */
  currency_type_name: string
  /**
   * Payment type ID
   */
  payment_type_id: number
  /**
   * Payment type name
   */
  payment_type_name: string
  /**
   * From amount
   */
  from_amount: number
  /**
   * To amount
   */
  to_amount: number
  /**
   * Percentage fee
   */
  percentage_fee: number
  /**
   * Flat fee
   */
  flat_fee: number
  /**
   * Rate type ID
   */
  rate_type_id: number
  /**
   * Rate type description
   */
  rate_type_description: string
  /**
   * Rate
   */
  rate: number
  /**
   * From currency code
   */
  from_currency_code: string
  // [k: string]: any;
}

export interface Country {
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
  /**
   * Country remittance enabled
   */
  remittance_enabled: boolean
  // [k: string]: any;
}

export interface DateRange {
  /**
   * Start date of the range
   */
  start: string
  /**
   * End date of the range
   */
  end: string
  // [k: string]: any;
}

export interface MonthlyChartItem {
  /**
   * Month number (1-12)
   */
  month: number
  /**
   * Year of the month
   */
  year: number
  /**
   * Total collected amount for this month
   */
  collect: number
  /**
   * Total transferred amount for this month
   */
  transfer: number
  /**
   * Total giftcard amount for this month
   */
  giftcard: number
  // [k: string]: any;
}

export interface ProviderStats {
  /**
   * Unique identifier of the provider
   */
  provider_id: string
  /**
   * Name of the provider
   */
  provider_name: string
  /**
   * Image URL of the provider
   */
  provider_image_url: string
  /**
   * Total amount for this provider
   */
  total_amount: number
  /**
   * Total count for this provider
   */
  total_count: number
  /**
   * Percentage of total
   */
  percentage: number
}

export interface ProvidersStats {
  /**
   * Statistics for collect providers
   */
  collect: ProviderStats[]
  /**
   * Statistics for transfer providers
   */
  transfer: ProviderStats[]
}
export interface ProviderStats {
  /**
   * Unique identifier of the provider
   */
  provider_id: string
  /**
   * Name of the provider
   */
  provider_name: string
  /**
   * Image URL of the provider
   */
  provider_image_url: string
  /**
   * Total amount for this provider
   */
  total_amount: number
  /**
   * Total count for this provider
   */
  total_count: number
  /**
   * Percentage of total
   */
  percentage: number
}

export interface RecentTransaction {
  /**
   * Unique identifier of the transaction
   */
  id: string
  /**
   * Name of the customer
   */
  customer: string
  /**
   * Date and time of the transaction
   */
  date: string
  /**
   * Amount of the transaction
   */
  amount: number
  /**
   * Currency code (e.g., XOF)
   */
  currency: string
  /**
   * Type of transaction
   */
  type: 'collect' | 'transfer' | 'giftcard'
  /**
   * Status of the transaction
   */
  status: 'success' | 'failed' | 'pending' | 'processing'
  /**
   * Date and time of the transaction creation
   */
  created_at: string
  /**
   * Image URL of the payer provider
   */
  payer_provider_image_url?: string
  /**
   * Image URL of the beneficiary provider
   */
  beneficiary_provider_image_url?: string
  // [k: string]: any;
}

export interface TotalStats {
  /**
   * Total amount collected
   */
  total_collected: number
  /**
   * Total amount transferred
   */
  total_transferred: number
  /**
   * Total amount of giftcards
   */
  total_giftcards_amount: number
  /**
   * Total count of giftcards
   */
  total_giftcards_count: number
  transactions: TransactionStats
  // [k: string]: any;
}
export interface TransactionStats {
  /**
   * Total number of transactions
   */
  total: number
  /**
   * Number of successful transactions
   */
  success: number
  /**
   * Number of failed transactions
   */
  failed: number
  /**
   * Number of ongoing transactions
   */
  ongoing: number
  // [k: string]: any;
}

export interface TransactionStats {
  /**
   * Total number of transactions
   */
  total: number
  /**
   * Number of successful transactions
   */
  success: number
  /**
   * Number of failed transactions
   */
  failed: number
  /**
   * Number of ongoing transactions
   */
  ongoing: number
  // [k: string]: any;
}

export interface BrandStatsResponse {
  /**
   * Name of the giftcard brand
   */
  name: string
  /**
   * Total number of transactions for this brand
   */
  total_transactions: number
  /**
   * Total amount of transactions for this brand
   */
  total_amount: number
  // [k: string]: any;
}

export interface CountryStock {
  /**
   * Product name
   */
  product: string
  /**
   * Purchase price
   */
  purchasePrice: number
  /**
   * Price expressed in CFA
   */
  priceInCfa: number
  /**
   * Validity in months
   */
  months?: string
  /**
   * Price expressed in EUR
   */
  priceInEuro?: number
  // [k: string]: any;
}

export interface GiftcardBuyerDetail {
  /**
   * Buyer id
   */
  id: string
  /**
   * Buyer firstname
   */
  firstname: string
  /**
   * Buyer lastname
   */
  lastname: string
  /**
   * Buyer phone number (digits only)
   */
  phone: string
  // [k: string]: any;
}

export interface GiftcardDetail {
  /**
   * Giftcard id
   */
  id: string
  /**
   * Giftcard custom sendchap id
   */
  x_id: string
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
   * Created at
   */
  created_at: string
  buyer: GiftcardBuyerDetail
  // [k: string]: any;
}
/**
 * Giftcard buyer
 */
export interface GiftcardBuyerDetail {
  /**
   * Buyer id
   */
  id: string
  /**
   * Buyer firstname
   */
  firstname: string
  /**
   * Buyer lastname
   */
  lastname: string
  /**
   * Buyer phone number (digits only)
   */
  phone: string
  // [k: string]: any;
}

export interface Stock {
  /**
   * Country name
   */
  country: string
  /**
   * Stock available per product for this country
   */
  countryStock: CountryStock[]
  // [k: string]: any;
}
export interface CountryStock {
  /**
   * Product name
   */
  product: string
  /**
   * Purchase price
   */
  purchasePrice: number
  /**
   * Price expressed in CFA
   */
  priceInCfa: number
  /**
   * Validity in months
   */
  months?: string
  /**
   * Price expressed in EUR
   */
  priceInEuro?: number
  // [k: string]: any;
}

export interface ValideStocks {
  /**
   * Giftcard brand
   */
  brand: string
  /**
   * Brand image URL
   */
  imageUrl: string
  /**
   * Brand description
   */
  description: string
  /**
   * SKUs available for the brand
   */
  skus: Stock[]
  // [k: string]: any;
}
export interface Stock {
  /**
   * Country name
   */
  country: string
  /**
   * Stock available per product for this country
   */
  countryStock: CountryStock[]
  // [k: string]: any;
}
export interface CountryStock {
  /**
   * Product name
   */
  product: string
  /**
   * Purchase price
   */
  purchasePrice: number
  /**
   * Price expressed in CFA
   */
  priceInCfa: number
  /**
   * Validity in months
   */
  months?: string
  /**
   * Price expressed in EUR
   */
  priceInEuro?: number
  // [k: string]: any;
}

export interface IssuerResponse {
  /**
   * Issuer ID
   */
  id: string
  /**
   * Issuer name
   */
  name: string
  /**
   * Issuer type
   */
  type: 'money' | 'airtime'
  // [k: string]: any;
}

export interface IssuerProviderRateCountry {
  /**
   * Country ID
   */
  id: string
  /**
   * Country name
   */
  name: string
  /**
   * Country image URL
   */
  image_url: string
  /**
   * List of providers
   */
  providers: IssuerProviderRateProvider[]
  // [k: string]: any;
}
export interface IssuerProviderRateProvider {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Issuer provider rate ID
   */
  issuer_provider_rate_id: string
  /**
   * Cashout rate
   */
  cashout_rate: number
  /**
   * Cashin rate
   */
  cashin_rate: number
  // [k: string]: any;
}

export interface IssuerProviderRateIssuer {
  /**
   * Issuer id
   */
  id: string
  /**
   * Issuer name
   */
  issuer_name: string
  /**
   * List of countries
   */
  countries: IssuerProviderRateCountry[]
  // [k: string]: any;
}
export interface IssuerProviderRateCountry {
  /**
   * Country ID
   */
  id: string
  /**
   * Country name
   */
  name: string
  /**
   * Country image URL
   */
  image_url: string
  /**
   * List of providers
   */
  providers: IssuerProviderRateProvider[]
  // [k: string]: any;
}
export interface IssuerProviderRateProvider {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Issuer provider rate ID
   */
  issuer_provider_rate_id: string
  /**
   * Cashout rate
   */
  cashout_rate: number
  /**
   * Cashin rate
   */
  cashin_rate: number
  // [k: string]: any;
}

export interface IssuerProviderRateProvider {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Issuer provider rate ID
   */
  issuer_provider_rate_id: string
  /**
   * Cashout rate
   */
  cashout_rate: number
  /**
   * Cashin rate
   */
  cashin_rate: number
  // [k: string]: any;
}

export interface NotificationCountry {
  /**
   * Country ID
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
   * Flag image (URL or path)
   */
  flag?: string
  // [k: string]: any;
}

export interface NotificationMobile {
  /**
   * Notification ID
   */
  id: string
  /**
   * Notification custom sendchap id
   */
  x_id: string
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Created at
   */
  created_at: string
  // [k: string]: any;
}

export interface NotificationWeb {
  /**
   * Notification ID
   */
  id: string
  /**
   * Notification custom sendchap id
   */
  x_id: string
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Whether to show notification to users
   */
  show_to_users: boolean
  /**
   * Created at
   */
  created_at: string
  /**
   * List of countries
   */
  countries: NotificationCountry[]
  // [k: string]: any;
}
export interface NotificationCountry {
  /**
   * Country ID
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
   * Flag image (URL or path)
   */
  flag?: string
  // [k: string]: any;
}

export interface BankAccount {
  /**
   * Bank account number
   */
  account_number: string
  // [k: string]: any;
}

export interface Beneficiary {
  /**
   * First name (required)
   */
  first_name: string
  /**
   * Last name (required)
   */
  last_name: string
  /**
   * Country code (required)
   */
  country_code: string
  /**
   * City name (required)
   */
  city_name: string
  /**
   * Relationship to sender ID (required)
   */
  relationship_to_sender_id: number
  /**
   * Phone number (required)
   */
  phone_number: string
  // [k: string]: any;
}

export interface BillingAddress {
  /**
   * Billing address first name
   */
  first_name: string
  /**
   * Billing address last name
   */
  last_name: string
  /**
   * Billing address country
   */
  country: string
  /**
   * Billing address city
   */
  city: string
  /**
   * Billing address state
   */
  state: string
  /**
   * Billing address zip code
   */
  zip: string
  /**
   * Billing address street address
   */
  address: string
  /**
   * Billing address phone number
   */
  phone: string
  // [k: string]: any;
}

export interface CreditCard {
  /**
   * Credit card number
   */
  number: string
  /**
   * Credit card verification value (CVV)
   */
  verification_value: string
  /**
   * Credit card holder name
   */
  holder: string
  /**
   * Credit card expiration month
   */
  exp_month: string
  /**
   * Credit card expiration year
   */
  exp_year: string
  // [k: string]: any;
}

export interface Customer {
  /**
   * Customer email address
   */
  email: string
  /**
   * Customer birth date
   */
  birth_date: string
  /**
   * Customer taxpayer ID
   */
  taxpayer_id: string
  // [k: string]: any;
}

export interface Payment {
  /**
   * Payer branch reference
   */
  payer_branch_reference: string
  /**
   * Payment type ID
   */
  payment_type_id: 1 | 2 | 3 | 4 | 5 | 6 | 7
  /**
   * Location code
   */
  location_code: string
  bank_account: BankAccount
  // [k: string]: any;
}
export interface BankAccount {
  /**
   * Bank account number
   */
  account_number: string
  // [k: string]: any;
}

export interface ProviderAvailability {
  /**
   * Whether cashout service is enabled
   */
  cashout_enabled: boolean
  /**
   * Whether cashin service is enabled
   */
  cashin_enabled: boolean
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  /**
   * Whether user must pay fees
   */
  must_pay_fees: boolean
  /**
   * Provider ID
   */
  provider_id: string
  // [k: string]: any;
}

export interface ProviderDetailMobile {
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
   * Country ID where provider operates
   */
  country_id: string
  /**
   * Type of validation required
   */
  validation_type: string
  /**
   * Instructions for using the provider
   */
  instruction: string
  /**
   * Additional information fields
   */
  extra: string[]
  provider_availability: ProviderAvailability
  /**
   * Length of OTP code
   */
  otp_length?: number
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  /**
   * Whether money transfer service is enabled
   */
  money_transfer_enabled: boolean
  // [k: string]: any;
}
export interface ProviderAvailability {
  /**
   * Whether cashout service is enabled
   */
  cashout_enabled: boolean
  /**
   * Whether cashin service is enabled
   */
  cashin_enabled: boolean
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  /**
   * Whether user must pay fees
   */
  must_pay_fees: boolean
  /**
   * Provider ID
   */
  provider_id: string
  // [k: string]: any;
}

export interface ProviderDetailWeb {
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
   * Country ID where provider operates
   */
  country_id: string
  /**
   * Country name where provider operates
   */
  country_name: string
  /**
   * Type of validation required
   */
  validation_type: string
  /**
   * Instructions for using the provider
   */
  instruction: string
  /**
   * Additional information fields
   */
  extra: string[]
  /**
   * List of issuers used for cashout
   */
  cashout_issuer_used: string[]
  /**
   * List of issuers used for cashin
   */
  cashin_issuer_used: string[]
  /**
   * Length of OTP code
   */
  otp_length?: number
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  /**
   * Whether money transfer service is enabled
   */
  money_transfer_enabled: boolean
  /**
   * Date and time of creation
   */
  created_at: string
  // [k: string]: any;
}

export interface GetRoleDetail {
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Role id
   */
  id: string
  // [k: string]: any;
}

export interface Permission {
  /**
   * Permission value 1
   */
  v1: string
  /**
   * Permission value 2
   */
  v2: string
  // [k: string]: any;
}

export interface PutUpdateServiceAvailabilitiesItem {
  /**
   * Service availability ID
   */
  id: string
  /**
   * Provider ID
   */
  provider_id?: string
  /**
   * Issuer ID for cashout service
   */
  cashout_issuer_id?: string
  /**
   * Issuer ID for cashin service
   */
  cashin_issuer_id?: string
  /**
   * Issuer ID for airtime service
   */
  airtime_issuer_id?: string
  /**
   * Whether user must pay fees
   */
  must_pay_fees: boolean
  /**
   * Whether cashout service is enabled
   */
  cashout_enabled: boolean
  /**
   * Whether cashin service is enabled
   */
  cashin_enabled: boolean
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  // [k: string]: any;
}

export interface PutUpdateServiceAvailabilitiesItem {
  /**
   * Service availability ID
   */
  id: string
  provider?: ServiceAvailabilityProvider
  /**
   * Whether cashout service is enabled
   */
  cashout_enabled: boolean
  /**
   * Whether cashin service is enabled
   */
  cashin_enabled: boolean
  cashout_issuer?: ServiceAvailabilityIssuer
  cashin_issuer?: ServiceAvailabilityIssuer1
  airtime_issuer?: ServiceAvailabilityIssuer2
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  /**
   * Whether user must pay fees
   */
  must_pay_fees: boolean
  // [k: string]: any;
}
/**
 * Provider
 */
export interface ServiceAvailabilityProvider {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Airtime enabled
   */
  airtime_enabled?: boolean
  /**
   * Money transfer enabled
   */
  money_transfer_enabled?: boolean
  /**
   * List of issuers used for cashin
   */
  cashin_issuer_used?: string[]
  /**
   * List of issuers used for cashout
   */
  cashout_issuer_used?: string[]
  /**
   * Created at
   */
  created_at?: string
  // [k: string]: any;
}
/**
 * Cashout issuer
 */
export interface ServiceAvailabilityIssuer {
  /**
   * Issuer ID
   */
  id: string
  /**
   * Issuer name
   */
  name: string
  /**
   * Issuer type
   */
  type: 'money' | 'airtime'
  /**
   * Created at
   */
  created_at?: string
  // [k: string]: any;
}
/**
 * Cashin issuer
 */
export interface ServiceAvailabilityIssuer1 {
  /**
   * Issuer ID
   */
  id: string
  /**
   * Issuer name
   */
  name: string
  /**
   * Issuer type
   */
  type: 'money' | 'airtime'
  /**
   * Created at
   */
  created_at?: string
  // [k: string]: any;
}
/**
 * Airtime issuer
 */
export interface ServiceAvailabilityIssuer2 {
  /**
   * Issuer ID
   */
  id: string
  /**
   * Issuer name
   */
  name: string
  /**
   * Issuer type
   */
  type: 'money' | 'airtime'
  /**
   * Created at
   */
  created_at?: string
  // [k: string]: any;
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
  // [k: string]: any;
}

export interface ServiceAvailabilityIssuer {
  /**
   * Issuer ID
   */
  id: string
  /**
   * Issuer name
   */
  name: string
  /**
   * Issuer type
   */
  type: 'money' | 'airtime'
  /**
   * Created at
   */
  created_at?: string
  // [k: string]: any;
}

export interface ServiceAvailabilityProvider {
  /**
   * Provider ID
   */
  id: string
  /**
   * Provider name
   */
  name: string
  /**
   * Provider image URL
   */
  image_url: string
  /**
   * Airtime enabled
   */
  airtime_enabled?: boolean
  /**
   * Money transfer enabled
   */
  money_transfer_enabled?: boolean
  /**
   * List of issuers used for cashin
   */
  cashin_issuer_used?: string[]
  /**
   * List of issuers used for cashout
   */
  cashout_issuer_used?: string[]
  /**
   * Created at
   */
  created_at?: string
  // [k: string]: any;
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
  // [k: string]: any;
} & {
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  user: TransactionUserDetails
  /**
   * Created at
   */
  created_at: string
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
}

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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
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
  // [k: string]: any;
}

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
  // [k: string]: any;
}

export interface AccountVerification {
  /**
   * Account verification request id
   */
  id: string
  /**
   * X id
   */
  x_id: string
  /**
   * Files
   */
  files?: string[]
  /**
   * User id
   */
  user_id: string
  /**
   * Type of id card
   */
  type_of_id_card?: 'cni' | 'passport'
  /**
   * Account verification request status
   */
  status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Reason
   */
  reason?: string
  /**
   * Message
   */
  message: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Updated at
   */
  updated_at: string
  // [k: string]: any;
}

export interface ClientUserResponse {
  /**
   * User id
   */
  id: string
  /**
   * User custom sendchap id
   */
  x_id: string
  /**
   * User firstname
   */
  firstname?: string
  /**
   * User lastname
   */
  lastname?: string
  /**
   * Is user has pincode
   */
  has_pin: boolean
  /**
   * Email
   */
  email?: string
  /**
   * User birthdate
   */
  birthdate?: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Country id
   */
  country_id: string
  country?: UserCountry
  /**
   * Verification status
   */
  verification_status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Referred by (code)
   */
  referred_by?: string
  /**
   * Referral code
   */
  referral_code?: string
  /**
   * Reward amount (int64)
   */
  reward_amount?: number
  /**
   * Accepted terms of service
   */
  accepted_tos: boolean
  /**
   * Last login
   */
  last_login?: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Updated at
   */
  updated_at: string
  account_verification?: AccountVerification
  /**
   * Validated phone numbers
   */
  validated_phone_numbers: ValidatedPhoneNumber[]
  /**
   * Is user phone verified
   */
  phone_verified: boolean
  /**
   * Is user email verified
   */
  email_verified: boolean
  /**
   * Is user active
   */
  active: boolean
  // [k: string]: any;
}
export interface UserCountry {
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
  // [k: string]: any;
}
export interface AccountVerification {
  /**
   * Account verification request id
   */
  id: string
  /**
   * X id
   */
  x_id: string
  /**
   * Files
   */
  files?: string[]
  /**
   * User id
   */
  user_id: string
  /**
   * Type of id card
   */
  type_of_id_card?: 'cni' | 'passport'
  /**
   * Account verification request status
   */
  status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Reason
   */
  reason?: string
  /**
   * Message
   */
  message: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Updated at
   */
  updated_at: string
  // [k: string]: any;
}
export interface ValidatedPhoneNumber {
  /**
   * Validated phone number id
   */
  id: string
  /**
   * Validated phone number name
   */
  name: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Validated phone number country code
   */
  country_code: string
  /**
   * User id
   */
  user_id: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Updated at
   */
  updated_at: string
  /**
   * Is validated phone number validated
   */
  validated: boolean
  // [k: string]: any;
}

export interface PostLoginResponseUser {
  /**
   * User id
   */
  id: string
  /**
   * User custom sendchap id
   */
  x_id: string
  /**
   * User firstname
   */
  firstname?: string
  /**
   * User lastname
   */
  lastname?: string
  /**
   * Is user has pincode
   */
  has_pin: boolean
  /**
   * Email
   */
  email?: string
  /**
   * User birthdate
   */
  birthdate?: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Is user phone verified
   */
  phone_verified: boolean
  /**
   * Is user email verified
   */
  email_verified: boolean
  /**
   * Verification status
   */
  verification_status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Referred by (code)
   */
  referred_by?: string
  /**
   * Referral code
   */
  referral_code?: string
  /**
   * Reward amount (int64)
   */
  reward_amount: number
  /**
   * Is user active
   */
  active?: boolean
  /**
   * Accepted terms of service
   */
  accepted_tos: boolean
  /**
   * Last login
   */
  last_login?: string
  /**
   * Role id
   */
  role_id: string
  /**
   * Role name
   */
  role_name: string
  /**
   * Created at
   */
  created_at: string
  account_verification?: AccountVerification
  /**
   * Validated phone numbers
   */
  validated_phone_numbers: ValidatedPhoneNumber[]
  country?: UserCountry
  // [k: string]: any;
}
export interface AccountVerification {
  /**
   * Account verification request id
   */
  id: string
  /**
   * X id
   */
  x_id: string
  /**
   * Files
   */
  files?: string[]
  /**
   * User id
   */
  user_id: string
  /**
   * Type of id card
   */
  type_of_id_card?: 'cni' | 'passport'
  /**
   * Account verification request status
   */
  status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Reason
   */
  reason?: string
  /**
   * Message
   */
  message: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Updated at
   */
  updated_at: string
  // [k: string]: any;
}
export interface ValidatedPhoneNumber {
  /**
   * Validated phone number id
   */
  id: string
  /**
   * Validated phone number name
   */
  name: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Validated phone number country code
   */
  country_code: string
  /**
   * User id
   */
  user_id: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Updated at
   */
  updated_at: string
  /**
   * Is validated phone number validated
   */
  validated: boolean
  // [k: string]: any;
}
export interface UserCountry {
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
  // [k: string]: any;
}

export interface PostSearchUserResponseItems {
  /**
   * User id
   */
  id: string
  /**
   * User custom sendchap id
   */
  x_id: string
  /**
   * User firstname
   */
  firstname?: string
  /**
   * User lastname
   */
  lastname?: string
  /**
   * Email
   */
  email?: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Country id
   */
  country_id: string
  /**
   * Created at
   */
  created_at: string
  /**
   * User active
   */
  active: boolean
  /**
   * Verification status
   */
  verification_status: 'in_progress' | 'refused' | 'verified' | 'unverified'
  /**
   * Role name
   */
  role_name: string
  // [k: string]: any;
}

export interface Role {
  /**
   * Role id
   */
  id: string
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  // [k: string]: any;
}

export interface UserCountry {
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
  // [k: string]: any;
}

export interface UserDailyStats {
  /**
   * Date
   */
  date: string
  /**
   * Day name
   */
  day_name: string
  /**
   * Number of users for this day (int64)
   */
  user_count: number
  // [k: string]: any;
}

export interface UserMonthlyStats {
  /**
   * Month name
   */
  month: string
  /**
   * Year
   */
  year: number
  /**
   * Number of users for this month (int64)
   */
  user_count: number
  // [k: string]: any;
}

export interface ValidatedPhoneNumber {
  /**
   * Validated phone number id
   */
  id: string
  /**
   * Validated phone number name
   */
  name: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Validated phone number country code
   */
  country_code: string
  /**
   * User id
   */
  user_id: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Updated at
   */
  updated_at: string
  /**
   * Is validated phone number validated
   */
  validated: boolean
  // [k: string]: any;
}

export interface ValidatedPhone {
  /**
   * Validated phone id
   */
  id: string
  /**
   * User id
   */
  user_id: string
  /**
   * Validated phone name
   */
  name: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Validated phone country code
   */
  country_code: string
  /**
   * Is phone validated
   */
  validated: boolean
  /**
   * Created at
   */
  created_at: string
  // [k: string]: any;
}
