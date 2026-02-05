export interface GetSettingResponseMobile {
  /**
   * Setting id
   */
  id: string;
  /**
   * Transaction fees
   */
  fees: number;
  /**
   * Daily transaction limit for verified users
   */
  verified_user_daily_limit: number;
  /**
   * Monthly transaction limit for verified users
   */
  verified_user_monthly_limit: number;
  /**
   * Daily transaction limit for unverified users
   */
  unverified_user_daily_limit: number;
  /**
   * Monthly transaction limit for unverified users
   */
  unverified_user_monthly_limit: number;
  /**
   * Whether giftcard service is available
   */
  giftcard_availability: boolean;
  /**
   * International transaction fees
   */
  international_fee: number;
  [k: string]: any;
}

export interface GetSettingResponseWeb {
  /**
   * Setting id
   */
  id: string;
  /**
   * Transaction fees
   */
  fees: number;
  /**
   * Daily transaction limit for verified users
   */
  verified_user_daily_limit: number;
  /**
   * Monthly transaction limit for verified users
   */
  verified_user_monthly_limit: number;
  /**
   * Daily transaction limit for unverified users
   */
  unverified_user_daily_limit: number;
  /**
   * Monthly transaction limit for unverified users
   */
  unverified_user_monthly_limit: number;
  /**
   * Whether giftcard service is available
   */
  giftcard_availability: boolean;
  /**
   * International transaction fees
   */
  international_fees: number;
  /**
   * Created at
   */
  created_at: string;
  /**
   * Updated at
   */
  updated_at: string;
  [k: string]: any;
}

export interface PostCreateSettingRequest {
  /**
   * Country ID for the settings
   */
  country_id: string;
  /**
   * Transaction fees
   */
  fees: number;
  /**
   * Daily transaction limit for verified users
   */
  verified_user_daily_limit: number;
  /**
   * Monthly transaction limit for verified users
   */
  verified_user_monthly_limit: number;
  /**
   * Daily transaction limit for unverified users
   */
  unverified_user_daily_limit: number;
  /**
   * Monthly transaction limit for unverified users
   */
  unverified_user_monthly_limit: number;
  /**
   * Whether giftcard service is available
   */
  giftcard_availability: boolean;
  /**
   * International transaction fees
   */
  international_fee: number;
  [k: string]: any;
}

export interface PostCreateSettingResponse {
  /**
   * Setting ID
   */
  id: string;
  /**
   * Country ID
   */
  country_id: string;
  /**
   * Transaction fees
   */
  fees: number;
  /**
   * Daily transaction limit for verified users
   */
  verified_user_daily_limit: number;
  /**
   * Monthly transaction limit for verified users
   */
  verified_user_monthly_limit: number;
  /**
   * Daily transaction limit for unverified users
   */
  unverified_user_daily_limit: number;
  /**
   * Monthly transaction limit for unverified users
   */
  unverified_user_monthly_limit: number;
  /**
   * Whether giftcard service is available
   */
  giftcard_availability: boolean;
  /**
   * International transaction fees
   */
  international_fee: number;
  /**
   * Created at
   */
  created_at: string;
  /**
   * Updated at
   */
  updated_at: string;
  [k: string]: any;
}

export interface PutUpdateSettingRequest {
  /**
   * Transaction fees
   */
  fees?: number;
  /**
   * Daily transaction limit for verified users
   */
  verified_user_daily_limit?: number;
  /**
   * Monthly transaction limit for verified users
   */
  verified_user_monthly_limit?: number;
  /**
   * Daily transaction limit for unverified users
   */
  unverified_user_daily_limit?: number;
  /**
   * Monthly transaction limit for unverified users
   */
  unverified_user_monthly_limit?: number;
  /**
   * Whether giftcard service is available
   */
  giftcard_availability?: boolean;
  /**
   * International transaction fees
   */
  international_fees?: number;
  [k: string]: any;
}

export interface PutUpdateSettingResponse {
  /**
   * Setting ID
   */
  id: string;
  /**
   * Country ID
   */
  country_id: string;
  /**
   * Transaction fees
   */
  fees: number;
  /**
   * Daily transaction limit for verified users
   */
  verified_user_daily_limit: number;
  /**
   * Monthly transaction limit for verified users
   */
  verified_user_monthly_limit: number;
  /**
   * Daily transaction limit for unverified users
   */
  unverified_user_daily_limit: number;
  /**
   * Monthly transaction limit for unverified users
   */
  unverified_user_monthly_limit: number;
  /**
   * Whether giftcard service is available
   */
  giftcard_availability: boolean;
  /**
   * International transaction fees
   */
  international_fees: number;
  /**
   * Created at
   */
  created_at: string;
  /**
   * Updated at
   */
  updated_at: string;
  [k: string]: any;
}

