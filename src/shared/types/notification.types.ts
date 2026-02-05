export interface GetAllNotificationResponseWeb {
  /**
   * List of notifications
   */
  items: NotificationWeb[]
  metadata: NotificationMetadata
  [k: string]: any
}
export interface NotificationWeb {
  /**
   * Notification ID
   */
  id: string
  /**
   * Notification custom sendchap id
   */
  x_id: string
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Whether to show notification to users
   */
  show_to_users: boolean
  /**
   * Created at
   */
  created_at: string
  /**
   * List of countries
   */
  countries: NotificationCountry[]
  [k: string]: any
}
export interface NotificationCountry {
  /**
   * Country ID
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Flag image (URL or path)
   */
  flag?: string
  [k: string]: any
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
  [k: string]: any
}

export interface GetNotificationResponseWeb {
  /**
   * Notification ID
   */
  id: string
  /**
   * Notification custom sendchap id
   */
  x_id: string
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Whether to show notification to users
   */
  show_to_users: boolean
  /**
   * Created at
   */
  created_at: string
  /**
   * List of countries
   */
  countries: NotificationCountry[]
  [k: string]: any
}
export interface NotificationCountry {
  /**
   * Country ID
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Flag image (URL or path)
   */
  flag?: string
  // [k: string]: any
}

export interface GetNotificationSummaryResponseWeb {
  /**
   * Total number of notifications
   */
  total: number
  /**
   * Number of active notifications
   */
  total_active: number
  /**
   * Number of inactive notifications
   */
  total_inactive: number
  [k: string]: any
}

export interface GetUnreadNotificationResponseMobile {
  /**
   * List of unread notifications
   */
  items: NotificationMobile[]
  [k: string]: any
}
export interface NotificationMobile {
  /**
   * Notification ID
   */
  id: string
  /**
   * Notification custom sendchap id
   */
  x_id: string
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Created at
   */
  created_at: string
  [k: string]: any
}

export interface PostCreateNotificationRequestWeb {
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Whether to show notification to users
   */
  show_to_users: boolean
  /**
   * List of country UUIDs where notification should be sent
   */
  countries: string[]
  [k: string]: any
}

export interface PostCreateNotificationResponseWeb {
  /**
   * Notification ID
   */
  id: string
  /**
   * Notification custom sendchap id
   */
  x_id: string
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Whether to show notification to users
   */
  show_to_users: boolean
  /**
   * Created at
   */
  created_at: string
  /**
   * List of countries
   */
  countries: NotificationCountry[]
  [k: string]: any
}
export interface NotificationCountry {
  /**
   * Country ID
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Flag image (URL or path)
   */
  flag?: string
  // [k: string]: any
}

export interface PutUpdateNotificationRequestWeb {
  /**
   * Notification title
   */
  title?: string
  /**
   * Notification message
   */
  message?: string
  /**
   * Whether to show notification to users
   */
  show_to_users?: boolean
  /**
   * List of country UUIDs where notification should be sent
   */
  countries?: string[]
  [k: string]: any
}

export interface PutUpdateNotificationResponseWeb {
  /**
   * Notification ID
   */
  id: string
  /**
   * Notification custom sendchap id
   */
  x_id: string
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message: string
  /**
   * Whether to show notification to users
   */
  show_to_users: boolean
  /**
   * Created at
   */
  created_at: string
  /**
   * List of countries
   */
  countries: NotificationCountry[]
  [k: string]: any
}
export interface NotificationCountry {
  /**
   * Country ID
   */
  id: string
  /**
   * Country custom sendchap id
   */
  x_id: string
  /**
   * Country name
   */
  name: string
  /**
   * Flag image (URL or path)
   */
  flag?: string
  // [k: string]: any;
}
