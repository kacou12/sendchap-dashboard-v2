export interface GetAllProviderResponseMobile {
  items: ProviderDetailMobile[]
  [k: string]: any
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
  [k: string]: any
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
  [k: string]: any
}

export interface GetAllProviderResponseWeb {
  items: ProviderDetailWeb[]
  [k: string]: any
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
  instruction?: string
  /**
   * Additional information fields
   */
  extra: string[]
  /**
   * List of issuers used for cashout
   */
  cashout_issuer_used: IssuerUsedDetailWeb[]
  /**
   * List of issuers used for cashin
   */
  cashin_issuer_used: IssuerUsedDetailWeb[]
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
  [k: string]: any
}
export interface IssuerUsedDetailWeb {
  /**
   * Issuer ID
   */
  id: string
  /**
   * Issuer name
   */
  name: string
  [k: string]: any
}

export interface PostCreateProviderRequestWeb {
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
  instruction?: string
  /**
   * Additional information fields
   */
  extra?: string[]
  /**
   * List of issuers used for cashout
   *
   * @minItems 1
   */
  cashout_issuer_used: [string, ...string[]]
  /**
   * List of issuers used for cashin
   *
   * @minItems 1
   */
  cashin_issuer_used: [string, ...string[]]
  /**
   * Length of OTP code
   */
  otp_length: number
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled: boolean
  /**
   * Whether money transfer service is enabled
   */
  money_transfer_enabled: boolean
  [k: string]: any
}

export interface PostCreateProviderResponseWeb {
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
  instruction?: string
  /**
   * Additional information fields
   */
  extra?: string[]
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
  [k: string]: any
}

export interface PutUpdateProviderRequestWeb {
  /**
   * Provider name
   */
  name?: string
  /**
   * Provider image URL
   */
  image_url?: string
  /**
   * Country ID where provider operates
   */
  country_id?: string
  /**
   * Type of validation required
   */
  validation_type?: string
  /**
   * Instructions for using the provider
   */
  instruction?: string
  /**
   * Additional information fields
   */
  extra?: string[]
  /**
   * List of issuers used for cashout
   *
   * @minItems 1
   */
  cashout_issuer_used?: [string, ...string[]]
  /**
   * List of issuers used for cashin
   *
   * @minItems 1
   */
  cashin_issuer_used?: [string, ...string[]]
  /**
   * Length of OTP code
   */
  otp_length?: number
  /**
   * Whether airtime service is enabled
   */
  airtime_enabled?: boolean
  /**
   * Whether money transfer service is enabled
   */
  money_transfer_enabled?: boolean
  [k: string]: any
}

export interface PutProviderUpdateResponseWeb {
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
  instruction?: string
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
  [k: string]: any
}
