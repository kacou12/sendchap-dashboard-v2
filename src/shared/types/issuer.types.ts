/**
 * List of all issuers
 */
export interface GetAllIssuersResponseWeb {
  /**
   * List of issuers
   */
  items: IssuerResponse[];
  [k: string]: any;
}
export interface IssuerResponse {
  /**
   * Issuer ID
   */
  id: string;
  /**
   * Issuer name
   */
  name: string;
  /**
   * Issuer type
   */
  type: 'money' | 'airtime';
  [k: string]: any;
}

export interface GetIssuerResponseWeb {
  /**
   * Issuer ID
   */
  id: string;
  /**
   * Issuer name
   */
  name: string;
  /**
   * Issuer type
   */
  type: 'money' | 'airtime';
  /**
   * Created at
   */
  created_at: string;
  [k: string]: any;
}

export interface PostCreateIssuerRequestWeb {
  /**
   * Issuer name
   */
  name: string;
  /**
   * Issuer type
   */
  type: 'money' | 'airtime';
  [k: string]: any;
}

export interface PostCreateIssuerResponseWeb {
  /**
   * Issuer ID
   */
  id: string;
  /**
   * Issuer name
   */
  name: string;
  /**
   * Issuer type
   */
  type: 'money' | 'airtime';
  /**
   * Created at
   */
  created_at: string;
  [k: string]: any;
}

export interface PutUpdateIssuerRequestWeb {
  /**
   * Issuer name
   */
  name?: string;
  /**
   * Issuer type
   */
  type?: 'money' | 'airtime';
  [k: string]: any;
}

export interface PutUpdateIssuerResponseWeb {
  /**
   * Issuer ID
   */
  id: string;
  /**
   * Issuer name
   */
  name: string;
  /**
   * Issuer type
   */
  type: 'money' | 'airtime';
  /**
   * Created at
   */
  created_at: string;
  [k: string]: any;
}

