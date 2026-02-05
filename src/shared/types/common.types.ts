/**
 * A metadata object to get pagination info about the response
 */
export interface AccountVerificationMetadata {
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
  // [k: string]: any;
}

/**
 * A pagination object to get paginated results
 */
export interface AccountVerificationPagination {
  /**
   * The max number of elements to get
   */
  limit: number
  /**
   * Page number for pagination
   */
  page: number
  /**
   * The order to use
   */
  order?: 'created_at' | 'name' | 'document_type' | 'status'
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc'
  // [k: string]: any;
}

/**
 * A metadata object to get pagination info about the response
 */
export interface GiftcardMetadata {
  /**
   * The current page number
   */
  currentPage?: number
  /**
   * The highest page number you can ask for
   */
  maxPage?: number
  /**
   * The total number of objects
   */
  count?: number
  /**
   * The number of items per page
   */
  itemsPerPage?: number
  // [k: string]: any;
}

/**
 * A metadata object to get pagination info about the response
 */
export interface NotificationMetadata {
  /**
   * The current page number
   */
  currentPage?: number
  /**
   * The highest page number you can ask for
   */
  maxPage?: number
  /**
   * The total number of objects
   */
  count?: number
  /**
   * The number of items per page
   */
  itemsPerPage?: number
  // [k: string]: any;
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
  // [k: string]: any;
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
    | 'active'
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc'
  // [k: string]: any;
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
  // [k: string]: any;
}
