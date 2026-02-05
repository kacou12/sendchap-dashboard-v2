export interface GetBelmoneyRatesAndFeesListResponse {
  /**
   * Indicates if there are errors
   */
  has_errors: boolean;
  /**
   * List of errors
   */
  errors?: {
    /**
     * Error code
     */
    error_code: string;
    /**
     * Error message
     */
    message: string;
    [k: string]: any;
  }[];
  /**
   * List of rates and fees
   */
  results: RatesAndFeesResult[];
  [k: string]: any;
}
export interface RatesAndFeesResult {
  /**
   * Country code
   */
  country_code: string;
  /**
   * Country name
   */
  country_name: string;
  /**
   * Payer ID
   */
  payer_id: number;
  /**
   * Payer name
   */
  payer_name: string;
  /**
   * Payer branch ID
   */
  payer_branch_id: number;
  /**
   * Payer branch name
   */
  payer_branch_name: string;
  /**
   * Currency code
   */
  currency_code: string;
  /**
   * Currency type name
   */
  currency_type_name: string;
  /**
   * Payment type ID
   */
  payment_type_id: number;
  /**
   * Payment type name
   */
  payment_type_name: string;
  /**
   * From amount
   */
  from_amount: number;
  /**
   * To amount
   */
  to_amount: number;
  /**
   * Percentage fee
   */
  percentage_fee: number;
  /**
   * Flat fee
   */
  flat_fee: number;
  /**
   * Rate type ID
   */
  rate_type_id: number;
  /**
   * Rate type description
   */
  rate_type_description: string;
  /**
   * Rate
   */
  rate: number;
  /**
   * From currency code
   */
  from_currency_code: string;
  [k: string]: any;
}

export interface GetPayerNetworkResponse {
  /**
   * List of payer networks
   */
  items: PayerNetworkResult[];
  [k: string]: any;
}
export interface PayerNetworkResult {
  /**
   * Payer branch ID
   */
  payer_branch_id: number;
  /**
   * Payer branch name
   */
  payer_branch_name: string;
  /**
   * Address line 1
   */
  address_1: string;
  /**
   * Address line 2
   */
  address_2: string;
  /**
   * City name
   */
  city_name: string;
  /**
   * State code
   */
  state_code: string;
  /**
   * Country code
   */
  country_code: string;
  /**
   * Phone number
   */
  phone_number: string;
  /**
   * Pay all cities
   */
  pay_all_cities: boolean;
  /**
   * Has locations
   */
  has_locations: boolean;
  /**
   * List of payment types
   */
  payment_types: number[];
  /**
   * List of currencies
   */
  currencies: string[];
  [k: string]: any;
}

export interface PostCreatePayerNetworkRequest {
  /**
   * Address line 1
   */
  address_1: string;
  /**
   * Address line 2
   */
  address_2: string;
  /**
   * City name
   */
  city_name: string;
  /**
   * Country code
   */
  country_code: string;
  /**
   * List of currencies
   */
  currencies: string[];
  /**
   * Has locations
   */
  has_locations: boolean;
  /**
   * Pay all cities
   */
  pay_all_cities: boolean;
  /**
   * Payer branch ID
   */
  payer_branch_id: number;
  /**
   * Payer branch name
   */
  payer_branch_name: string;
  /**
   * List of payment types
   */
  payment_types: number[];
  /**
   * Phone number
   */
  phone_number: string;
  /**
   * State code
   */
  state_code: string;
  [k: string]: any;
}

export interface PostPreRegisterIncomingTransactionResponse {
  /**
   * Indicates if there are errors
   */
  has_errors: boolean;
  /**
   * List of errors
   */
  errors?: {
    /**
     * Error code
     */
    error_code: string;
    /**
     * Error message
     */
    message: string;
    [k: string]: any;
  }[];
  /**
   * Transaction reference
   */
  reference: string;
  /**
   * Transfer PIN
   */
  transfer_pin: string;
  /**
   * Transfer ID
   */
  transfer_id: string;
  /**
   * Status ID
   */
  status_id: number;
  [k: string]: any;
}

