export interface AuthResponseMobile {
  /**
   * User access token
   */
  access_token: string
  /**
   * User refresh token
   */
  refresh_token: string
  /**
   * User token type
   */
  token_type: 'bearer' | 'mac' | 'basic' | 'digest'
  /**
   * User token duration
   */
  duration: string
  user?: ClientUserResponse
  [k: string]: any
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
  [k: string]: any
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
  [k: string]: any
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
  [k: string]: any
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
  [k: string]: any
}

export interface GetAvatarByPhoneRequestMobile {
  /**
   * User country id
   */
  country_id: string
  /**
   * User phone number (digits only)
   */
  phone: string
  [k: string]: any
}

export interface GetUserByIdResponseWeb {
  /**
   * User id
   */
  id: string
  /**
   * Sendchap id
   */
  sendchap_id: string
  /**
   * User firstname
   */
  firstname?: string
  /**
   * Nom
   */
  lastname?: string
  /**
   * Email
   */
  email?: string
  /**
   * User birthdate (format DD/MM/YYYY)
   */
  birthdate?: string
  /**
   * Avatar (URL or path)
   */
  avatar: string
  /**
   * User phone number
   */
  phone: string
  /**
   * Phone verified
   */
  phone_verified: boolean
  /**
   * Email verified
   */
  email_verified: boolean
  /**
   * Country id
   */
  country_id: string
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
   * Withdrawn amount (int64)
   */
  withdrawn_amount: number
  /**
   * Reward amount (int64)
   */
  reward_amount: number
  /**
   * is super admin user
   */
  is_superuser: boolean
  /**
   * is active user
   */
  active: boolean
  /**
   * Accepted terms of service
   */
  accepted_tos: boolean
  /**
   * Role id
   */
  role_id: string
  /**
   * Validated phone numbers
   */
  validated_phone_numbers: string[]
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
  role?: Role
  account_verification?: AccountVerification
  [k: string]: any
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
  [k: string]: any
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
  // [k: string]: any
}

export interface GetUserStatsResponseWeb {
  /**
   * Total number of users (int64)
   */
  count_users: number
  /**
   * Number of verified users (int64)
   */
  count_users_verified: number
  /**
   * Number of unverified users (int64)
   */
  count_users_unverified: number
  /**
   * Number of users with verification in progress (int64)
   */
  count_users_in_progress: number
  /**
   * Number of users created in the current month (int64)
   */
  current_month_users_count: number
  /**
   * Number of users created in the last month (int64)
   */
  last_month_users_count: number
  /**
   * Number of users created today (int64)
   */
  today_users_count: number
  /**
   * Number of users created in the last day (int64)
   */
  last_day_users_count: number
  /**
   * Monthly user statistics
   */
  monthly_stats: UserMonthlyStats[]
  /**
   * Daily user statistics
   */
  daily_stats: UserDailyStats[]
  [k: string]: any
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
  [k: string]: any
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
  [k: string]: any
}

export interface PostCreateAdminRequestWeb {
  /**
   * The user's email address.
   */
  email: string
  /**
   * User phone number
   */
  phone: string
  /**
   * User firstname
   */
  firstname: string
  /**
   * User lastname
   */
  lastname: string
  /**
   * User country id
   */
  country_id: string
  /**
   * birthdate of the user format DD/MM/YYYY
   */
  birthdate: string
  /**
   * User role id
   */
  role_id: string
  [k: string]: any
}

export interface PostCreateAdminResponseWeb {
  /**
   * User id
   */
  id: string
  /**
   * Sendchap id
   */
  sendchap_id: string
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
   * birthdate of the user format DD/MM/YYYY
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
   * Phone verified
   */
  phone_verified: boolean
  /**
   * Email verified
   */
  email_verified: boolean
  /**
   * Country id
   */
  country_id: string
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
   * Withdrawn amount (int64)
   */
  withdrawn_amount: number
  /**
   * Reward amount (int64)
   */
  reward_amount: number
  /**
   * is super admin user
   */
  is_superuser: boolean
  /**
   * is active user
   */
  active: boolean
  /**
   * Accepted terms of service
   */
  accepted_tos: boolean
  /**
   * Role id
   */
  role_id: string
  /**
   * Validated phone numbers
   */
  validated_phone_numbers: string[]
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
  role?: Role
  account_verification?: AccountVerification
  [k: string]: any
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

export interface PostForgotPinCodeRequestMobile {
  /**
   * User country id
   */
  country_id: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * OTP delivery method
   */
  send_otp_by?: 'sms' | 'voice' | 'whatsapp'
  [k: string]: any
}

export interface PostLoginRequestWeb {
  /**
   * User email
   */
  email: string
  /**
   * User password
   */
  password: string
  [k: string]: any
}

export interface PostLoginResponseWeb {
  /**
   * User access token
   */
  access_token: string
  /**
   * User token type
   */
  token_type: 'bearer' | 'mac' | 'basic' | 'digest'
  /**
   * User token duration
   */
  duration: string
  user?: PostLoginResponseUser
  [k: string]: any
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
  [k: string]: any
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

export interface PostPincodeLoginRequestMobile {
  /**
   * User country id
   */
  country_id: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * PIN code (5 digits)
   */
  pin_code: string
  [k: string]: any
}

export interface PostSearchUserRequestWeb {
  /**
   * A string to search for user
   */
  query?: string
  pagination: Pagination
  /**
   * User country id
   */
  country_id: string
  /**
   * User active
   */
  active?: boolean
  /**
   * User has pin
   */
  has_pin?: boolean
  /**
   * User profile completed
   */
  profile_completed?: boolean
  /**
   * User phone verified
   */
  phone_verified?: boolean
  [k: string]: any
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
    | 'fullname'
    | 'active'
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc'
  [k: string]: any
}

/**
 * The response to get all users
 */
export interface PostSearchUserResponseWeb {
  items: PostSearchUserResponseItems[]
  metadata: Metadata
  [k: string]: any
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
  [k: string]: any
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
  [k: string]: any
}

export interface PostSetFirstPincodeMobile {
  /**
   * PIN code (5 digits)
   */
  pin_code: string
  [k: string]: any
}

export interface PostStartVerificationRequestMobile {
  /**
   * User country id
   */
  country_id: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * User firstname
   */
  firstname: string
  /**
   * User lastname
   */
  lastname: string
  /**
   * User birthdate format DD/MM/YYYY
   */
  birthdate: string
  /**
   * User referred by code
   */
  referred_by?: string
  /**
   * Acceptance of the terms of use
   */
  accepted_tos: boolean
  /**
   * PIN code (5 digits)
   */
  pin_code: string
  /**
   * OTP delivery method
   */
  send_otp_by: 'sms' | 'voice' | 'whatsapp'
  /**
   * Device ID
   */
  device_id?: string
  /**
   * City
   */
  city?: string
  /**
   * State
   */
  state?: string
  /**
   * Zip code
   */
  zip?: string
  /**
   * Address
   */
  address?: string
  /**
   * Address
   */
  address_line_1?: string
  /**
   * Language
   */
  language?: 'fr' | 'en'
  [k: string]: any
}

export interface PostUpdatePincodeRequestMobile {
  /**
   * Last OTP code 5 digits
   */
  last_pin_code: string
  /**
   * New OTP code 5 digits
   */
  new_pin_code: string
  [k: string]: any
}

export interface PostVerifyForgotPinCodeOtpRequestMobile {
  /**
   * User country id
   */
  country_id: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * OTP code (5 digits)
   */
  otp: string
  [k: string]: any
}

export interface PostVerifyOtpRequestMobile {
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * OTP code 5 digits
   */
  otp: string
  [k: string]: any
}

export interface PutUpdateAccountRequestMobile {
  /**
   * Prénom de l'utilisateur
   */
  firstname?: string
  /**
   * Nom de famille de l'utilisateur
   */
  lastname?: string
  /**
   * birthdate of the user format DD/MM/YYYY
   */
  birthdate?: string
  /**
   * URL de l'avatar
   */
  avatar?: string
  /**
   * ID d'abonnement OneSignal
   */
  onesignal_subs_id?: string
  [k: string]: any
}

export interface PutUpdatePinCodeRequestMobile {
  /**
   * User country id
   */
  country_id: string
  /**
   * Verification token
   */
  token: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * New PIN code (5 digits)
   */
  new_pin_code: string
  [k: string]: any
}

export interface PutUpdateUserRequestMobile {
  /**
   * User firstname
   */
  firstname?: string
  /**
   * User lastname
   */
  lastname?: string
  /**
   * birthdate of the user format DD/MM/YYYY
   */
  birthdate?: string
  /**
   * User email address
   */
  email?: string
  /**
   * Avatar name
   */
  avatar?: string
  /**
   * Is user accepte terms of use
   */
  accepted_tos?: boolean
  /**
   * OneSignal subscription ID
   */
  onesignal_subs_id?: string
  [k: string]: any
}

export interface PutUpdateUserRequestWeb {
  /**
   * User firstname
   */
  firstname?: string
  /**
   * User lastname
   */
  lastname?: string
  /**
   * birthdate of the user format DD/MM/YYYY
   */
  birthdate?: string
  /**
   * User email address
   */
  email?: string
  /**
   * User password
   */
  password?: string
  /**
   * User role id
   */
  role_id?: string
  /**
   * Is user account active
   */
  active?: boolean
  [k: string]: any
}

export type UserRemittanceResponse = PostSearchUserResponseItems & {
  address: string
}
