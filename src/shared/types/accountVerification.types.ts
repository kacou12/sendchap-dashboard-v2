export interface GetAccountVerificationStatsResponseWeb {
  /**
   * Total number of in progress verification requests
   */
  total_in_progress: number;
  /**
   * Total number of verified verification requests
   */
  total_verified: number;
  /**
   * Total number of unverified verification requests
   */
  total_unverified: number;
  /**
   * Total number of refused verification requests
   */
  total_refused: number;
  [k: string]: any;
}

export interface PostSearchAccountVerificationRequestWeb {
  /**
   * A string to search for verification requests
   */
  query?: string;
  pagination: AccountVerificationPagination;
  /**
   * Verification request status
   */
  status?: 'in_progress' | 'verified' | 'unverified' | 'refused';
  /**
   * Document type
   */
  document_type?: 'cni' | 'passport' | 'driving_license';
  /**
   * Country ID to filter verification requests
   */
  country_id: string;
  [k: string]: any;
}
/**
 * A pagination object to get paginated results
 */
export interface AccountVerificationPagination {
  /**
   * The max number of elements to get
   */
  limit: number;
  /**
   * Page number for pagination
   */
  page: number;
  /**
   * The order to use
   */
  order?: 'created_at' | 'name' | 'document_type' | 'status';
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc';
  [k: string]: any;
}

export interface PostSearchAccountVerificationResponseWeb {
  /**
   * Account verification items list
   */
  items: AccountVerificationDetail[];
  metadata: AccountVerificationMetadata;
  [k: string]: any;
}
export interface AccountVerificationDetail {
  /**
   * Account verification id
   */
  id: string;
  /**
   * Account verification custom sendchap id
   */
  x_id: string;
  /**
   * Account verification document type
   */
  document_type?: 'cni' | 'passport';
  /**
   * Account verification status
   */
  status: 'in_progress' | 'verified' | 'unverified' | 'refused';
  /**
   * Account verification reason
   */
  reason?: string;
  /**
   * Account verification message
   */
  message: string;
  /**
   * Account verification created at
   */
  created_at: string;
  user?: AccountVerificationUserDetail;
  /**
   * Account verification files URLs
   */
  files_urls?: string[];
  [k: string]: any;
}
/**
 * Account verification user
 */
export interface AccountVerificationUserDetail {
  /**
   * User id
   */
  id: string;
  /**
   * User custom sendchap id
   */
  x_id: string;
  /**
   * User firstname
   */
  firstname?: string;
  /**
   * User lastname
   */
  lastname?: string;
  /**
   * Email
   */
  email?: string;
  /**
   * Is user account active
   */
  active?: boolean;
  /**
   * User birthdate
   */
  birthdate?: string;
  /**
   * Avatar (URL or path)
   */
  avatar: string;
  /**
   * User phone number (digits only)
   */
  phone: string;
  /**
   * Country id
   */
  country_id: string;
  /**
   * Verification status
   */
  verification_status: 'in_progress' | 'refused' | 'verified' | 'unverified';
  /**
   * Created at
   */
  created_at: string;
  [k: string]: any;
}
/**
 * A metadata object to get pagination info about the response
 */
export interface AccountVerificationMetadata {
  /**
   * The current page number
   */
  currentPage: number;
  /**
   * The highest page number you can ask for
   */
  maxPage: number;
  /**
   * The total number of objects
   */
  count: number;
  /**
   * The number of items per page
   */
  itemsPerPage: number;
  [k: string]: any;
}

export interface PutUpdateAccountVerificationWeb {
  /**
   * New verification request status
   */
  status: 'refused' | 'verified' | 'unverified';
  /**
   * Reason for status change
   */
  reason?: string;
  /**
   * Message to send to user
   */
  message?: string;
  [k: string]: any;
}

