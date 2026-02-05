export type GetCardsListResponseClient = CardDetailSchemaJson[];

export interface CardDetailSchemaJson {
  /**
   * Card unique identifier
   */
  id: string;
  /**
   * Card brand (Visa, Mastercard, American Express, etc.)
   */
  brand: string;
  /**
   * Last 4 digits of the card number
   */
  last4: string;
  /**
   * Card expiration month (01-12)
   */
  expiration_month: string;
  /**
   * Card expiration year (4 digits, e.g., 2025)
   */
  expiration_year: string;
  /**
   * Cardholder full name
   */
  holder_name: string;
  /**
   * Card creation timestamp
   */
  created_at: string;
  [k: string]: any;
}

