/**
 * Exchange rate information
 */
export interface GetExchangeRateResponseWeb {
  /**
   * Currency pair (e.g., EUR-XOF, USD-XAF)
   */
  currency: string;
  /**
   * Exchange rate value
   */
  rate: number;
  /**
   * Date and time of the exchange rate
   */
  date: string;
}

