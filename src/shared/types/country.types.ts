export interface GetCountriesResponse {
  /**
   * List of countries
   */
  items: Country[];
  [k: string]: any;
}
export interface Country {
  /**
   * Country id
   */
  id: string;
  /**
   * Country custom sendchap id
   */
  x_id: string;
  /**
   * Country name
   */
  name: string;
  /**
   * Country code
   */
  code: string;
  /**
   * Country iso code
   */
  iso_code: string;
  /**
   * Country phone number length
   */
  phonenumber_length: number;
  /**
   * Country flag image (URL or path)
   */
  flag?: string;
  /**
   * Country remittance enabled
   */
  remittance_enabled: boolean;
  [k: string]: any;
}

export interface PostCreateCountryRequest {
  /**
   * Country name
   */
  name: string;
  /**
   * Country code
   */
  code: string;
  /**
   * Country iso code
   */
  iso_code: string;
  /**
   * Expected phone number length
   */
  phonenumber_length: number;
  /**
   * Flag image (URL or path)
   */
  flag?: string;
  [k: string]: any;
}

export interface PostCreateCountryResponseWeb {
  /**
   * Country id
   */
  id: string;
  /**
   * Country custom sendchap id
   */
  x_id: string;
  /**
   * Country name
   */
  name: string;
  /**
   * Country code
   */
  code: string;
  /**
   * Country iso code
   */
  iso_code: string;
  /**
   * Country phone number length
   */
  phonenumber_length: number;
  /**
   * Created at
   */
  created_at: string;
  /**
   * Country flag image (URL or path)
   */
  flag?: string;
  [k: string]: any;
}

export interface PutUpdateCountryRequestWeb {
  /**
   * Country name
   */
  name?: string;
  /**
   * Country code
   */
  code?: string;
  /**
   * Country iso code
   */
  iso_code?: string;
  /**
   * Expected phone number length
   */
  phonenumber_length?: number;
  /**
   * Flag image (URL or path)
   */
  flag?: string;
  [k: string]: any;
}

export interface PutUpdateCountryResponseWeb {
  /**
   * Country id
   */
  id: string;
  /**
   * Country custom sendchap id
   */
  x_id: string;
  /**
   * Country name
   */
  name: string;
  /**
   * Country code
   */
  code: string;
  /**
   * Country iso code
   */
  iso_code: string;
  /**
   * Country phone number length
   */
  phonenumber_length: number;
  /**
   * Created at
   */
  created_at: string;
  /**
   * Country flag image (URL or path)
   */
  flag?: string;
  [k: string]: any;
}

