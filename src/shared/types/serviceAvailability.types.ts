export interface GetCountryServiceAvailabilityResponseWeb {
  service_availabilities?: PutUpdateServiceAvailabilitiesItem[]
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
  [k: string]: any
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

export interface PostCreateServiceAvailabilityWeb {
  /**
   * Provider ID
   */
  provider_id: string
  /**
   * Country ID
   */
  country_id: string
  /**
   * Whether cashout service is enabled
   */
  cashout_enabled: boolean
  /**
   * Whether cashin service is enabled
   */
  cashin_enabled: boolean
  /**
   * Issuer ID for cashout service
   */
  cashout_issuer_id: string
  /**
   * Issuer ID for cashin service
   */
  cashin_issuer_id: string
  /**
   * Issuer ID for airtime service
   */
  airtime_issuer_id?: string
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  // [k: string]: any;
}

export interface PostCreateServiceAvailabilityResponseWeb {
  /**
   * Service availability ID
   */
  id: string
  /**
   * Provider ID
   */
  provider_id: string
  provider?: ServiceAvailabilityProvider
  /**
   * Whether cashout service is enabled
   */
  cashout_enabled: boolean
  /**
   * Whether cashin service is enabled
   */
  cashin_enabled: boolean
  /**
   * Issuer ID for cashout service
   */
  cashout_issuer_id: string
  cashout_issuer?: ServiceAvailabilityIssuer
  /**
   * Issuer ID for cashin service
   */
  cashin_issuer_id: string
  cashin_issuer?: ServiceAvailabilityIssuer1
  /**
   * Issuer ID for airtime service
   */
  airtime_issuer_id?: string
  airtime_issuer?: ServiceAvailabilityIssuer2
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  /**
   * Whether money transfer service is enabled
   */
  money_transfer_enabled: boolean
  /**
   * Whether user must pay fees
   */
  must_pay_fees: boolean
  country: TransactionCountry
  /**
   * Provider created at
   */
  created_at: string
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

export interface PutUpdateServiceAvailabilityWeb {
  service_availabilities?: PutUpdateServiceAvailabilitiesItem[]
  // [k: string]: any;
}

export interface ProviderServiceAvailabilityPayload {
  id: string
  cashin_issuer_id: string
  cashout_issuer_id: string
  airtime_issuer_id?: string
  cashin_enabled: boolean
  cashout_enabled: boolean
  airtime_enabled: boolean
  provider_id: string
  must_pay_fees: boolean
}
