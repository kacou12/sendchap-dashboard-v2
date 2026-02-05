export interface GetUserValidatedPhonesResponseMobile {
  /**
   * List of validated phones
   */
  validated_phones: ValidatedPhone[];
  [k: string]: any;
}
export interface ValidatedPhone {
  /**
   * Validated phone id
   */
  id: string;
  /**
   * User id
   */
  user_id: string;
  /**
   * Validated phone name
   */
  name: string;
  /**
   * User phone number (digits only)
   */
  phone: string;
  /**
   * Validated phone country code
   */
  country_code: string;
  /**
   * Is phone validated
   */
  validated: boolean;
  /**
   * Created at
   */
  created_at: string;
  [k: string]: any;
}

export interface PostCreateValidatedPhoneRequest {
  /**
   * Validated phone name
   */
  name: string;
  /**
   * User phone number (digits only)
   */
  phone: string;
  /**
   * Validated phone country code
   */
  country_code: string;
  [k: string]: any;
}

export interface PostVerifyValidatedPhoneOtpRequest {
  /**
   * User phone number (digits only)
   */
  phone: string;
  /**
   * Validated phone country code
   */
  country_code: string;
  /**
   * OTP code 5 digits
   */
  otp: string;
  [k: string]: any;
}

