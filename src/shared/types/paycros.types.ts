export interface PostCardAndBillingRequestPayload {
  /**
   * Payment amount
   */
  amount: number;
  /**
   * Payment description
   */
  description: string;
  customer: Customer;
  billing_address: BillingAddress;
  credit_card: CreditCard;
  /**
   * Device identifier
   */
  device_id: string;
  /**
   * Saved credit card identifier
   */
  credit_card_id?: string;
  /**
   * Transfer reason ID (required)
   */
  transfer_reason_id: 1 | 2 | 3 | 5 | 7 | 9 | 11 | 15 | 17 | 23 | 25 | 27 | 29 | 36;
  beneficiary: Beneficiary;
  payment: Payment;
  [k: string]: any;
}
export interface Customer {
  /**
   * Customer email address
   */
  email: string;
  /**
   * Customer birth date
   */
  birth_date: string;
  /**
   * Customer taxpayer ID
   */
  taxpayer_id: string;
  [k: string]: any;
}
export interface BillingAddress {
  /**
   * Billing address first name
   */
  first_name: string;
  /**
   * Billing address last name
   */
  last_name: string;
  /**
   * Billing address country
   */
  country: string;
  /**
   * Billing address city
   */
  city: string;
  /**
   * Billing address state
   */
  state: string;
  /**
   * Billing address zip code
   */
  zip: string;
  /**
   * Billing address street address
   */
  address: string;
  /**
   * Billing address phone number
   */
  phone: string;
  [k: string]: any;
}
export interface CreditCard {
  /**
   * Credit card number
   */
  number: string;
  /**
   * Credit card verification value (CVV)
   */
  verification_value: string;
  /**
   * Credit card holder name
   */
  holder: string;
  /**
   * Credit card expiration month
   */
  exp_month: string;
  /**
   * Credit card expiration year
   */
  exp_year: string;
  [k: string]: any;
}
export interface Beneficiary {
  /**
   * First name (required)
   */
  first_name: string;
  /**
   * Last name (required)
   */
  last_name: string;
  /**
   * Country code (required)
   */
  country_code: string;
  /**
   * City name (required)
   */
  city_name: string;
  /**
   * Relationship to sender ID (required)
   */
  relationship_to_sender_id: number;
  /**
   * Phone number (required)
   */
  phone_number: string;
  [k: string]: any;
}
export interface Payment {
  /**
   * Payer branch reference
   */
  payer_branch_reference: string;
  /**
   * Payment type ID
   */
  payment_type_id: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /**
   * Location code
   */
  location_code: string;
  bank_account: BankAccount;
  [k: string]: any;
}
export interface BankAccount {
  /**
   * Bank account number
   */
  account_number: string;
  [k: string]: any;
}

