export interface GetAllIssuerProviderRateResponseWeb {
  /**
   * List of issuer provider rates
   */
  items: IssuerProviderRateIssuer[];
  [k: string]: any;
}
export interface IssuerProviderRateIssuer {
  /**
   * Issuer id
   */
  id: string;
  /**
   * Issuer name
   */
  issuer_name: string;
  /**
   * List of countries
   */
  countries: IssuerProviderRateCountry[];
  [k: string]: any;
}
export interface IssuerProviderRateCountry {
  /**
   * Country ID
   */
  id: string;
  /**
   * Country name
   */
  name: string;
  /**
   * Country image URL
   */
  image_url: string;
  /**
   * List of providers
   */
  providers: IssuerProviderRateProvider[];
  [k: string]: any;
}
export interface IssuerProviderRateProvider {
  /**
   * Provider ID
   */
  id: string;
  /**
   * Provider name
   */
  name: string;
  /**
   * Issuer provider rate ID
   */
  issuer_provider_rate_id: string;
  /**
   * Cashout rate
   */
  cashout_rate: number;
  /**
   * Cashin rate
   */
  cashin_rate: number;
  [k: string]: any;
}

export interface PostCreateIssuerProviderRateRequestWeb {
  /**
   * List of issuer provider rates
   *
   * @minItems 1
   */
  items?: [
    {
      /**
       * Issuer ID
       */
      issuer_id: string;
      /**
       * Provider ID
       */
      provider_id: string;
      /**
       * Cashout rate
       */
      cashout_rate: number;
      /**
       * Cashin rate
       */
      cashin_rate: number;
      [k: string]: any;
    },
    ...{
      /**
       * Issuer ID
       */
      issuer_id: string;
      /**
       * Provider ID
       */
      provider_id: string;
      /**
       * Cashout rate
       */
      cashout_rate: number;
      /**
       * Cashin rate
       */
      cashin_rate: number;
      [k: string]: any;
    }[]
  ];
  [k: string]: any;
}

export interface PostCreateIssuerProviderRateResponseWeb {
  /**
   * List of issuer provider rates
   *
   * @minItems 1
   */
  items: [
    {
      /**
       * Issuer provider rate ID
       */
      id: string;
      /**
       * Issuer ID
       */
      issuer_id: string;
      /**
       * Provider ID
       */
      provider_id: string;
      /**
       * Cashout rate
       */
      cashout_rate: number;
      /**
       * Cashin rate
       */
      cashin_rate: number;
      [k: string]: any;
    },
    ...{
      /**
       * Issuer provider rate ID
       */
      id: string;
      /**
       * Issuer ID
       */
      issuer_id: string;
      /**
       * Provider ID
       */
      provider_id: string;
      /**
       * Cashout rate
       */
      cashout_rate: number;
      /**
       * Cashin rate
       */
      cashin_rate: number;
      [k: string]: any;
    }[]
  ];
  [k: string]: any;
}

export interface PutUpdateIssuerProviderRateRequestWeb {
  /**
   * Cashout rate
   */
  cashout_rate?: number;
  /**
   * Cashin rate
   */
  cashin_rate?: number;
  [k: string]: any;
}

export interface PutUpdateIssuerProviderRateResponseWeb {
  /**
   * Issuer provider rate ID
   */
  id: string;
  /**
   * Issuer ID
   */
  issuer_id: string;
  /**
   * Provider ID
   */
  provider_id: string;
  /**
   * Cashout rate
   */
  cashout_rate: number;
  /**
   * Cashin rate
   */
  cashin_rate: number;
  [k: string]: any;
}

