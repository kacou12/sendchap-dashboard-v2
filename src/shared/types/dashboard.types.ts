export interface GetDashboardStatsResponse {
  /**
   * Period of the statistics
   */
  period: 'today' | 'yesterday' | 'week' | 'month' | 'year' | 'custom'
  date_range: DateRange
  total_stats: TotalStats
  providers: ProvidersStats
  /**
   * Monthly chart data
   */
  monthly_chart: MonthlyChartItem[]
  /**
   * List of recent transactions
   */
  recent_transactions: RecentTransaction[]
  [k: string]: any
}
export interface DateRange {
  /**
   * Start date of the range
   */
  start: string
  /**
   * End date of the range
   */
  end: string
  [k: string]: any
}
export interface TotalStats {
  /**
   * Total amount collected
   */
  total_collected: number
  /**
   * Total amount transferred
   */
  total_transferred: number
  /**
   * Total amount of giftcards
   */
  total_giftcards_amount: number
  /**
   * Total count of giftcards
   */
  total_giftcards_count: number
  transactions: TransactionStats
  [k: string]: any
}
export interface TransactionStats {
  /**
   * Total number of transactions
   */
  total: number
  /**
   * Number of successful transactions
   */
  success: number
  /**
   * Number of failed transactions
   */
  failed: number
  /**
   * Number of ongoing transactions
   */
  ongoing: number
  [k: string]: any
}
export interface ProvidersStats {
  /**
   * Statistics for collect providers
   */
  collect: ProviderStats[]
  /**
   * Statistics for transfer providers
   */
  transfer: ProviderStats[]
}
export interface ProviderStats {
  /**
   * Unique identifier of the provider
   */
  provider_id: string
  /**
   * Name of the provider
   */
  provider_name: string
  /**
   * Image URL of the provider
   */
  provider_image_url: string
  /**
   * Total amount for this provider
   */
  total_amount: number
  /**
   * Total count for this provider
   */
  total_count: number
  /**
   * Percentage of total
   */
  percentage: number
}
export interface MonthlyChartItem {
  /**
   * Month number (1-12)
   */
  month: number
  /**
   * Year of the month
   */
  year: number
  /**
   * Total collected amount for this month
   */
  collect: number
  /**
   * Total transferred amount for this month
   */
  transfer: number
  /**
   * Total giftcard amount for this month
   */
  giftcard: number
  [k: string]: any
}
export interface RecentTransaction {
  /**
   * Unique identifier of the transaction
   */
  id: string
  /**
   * Name of the customer
   */
  customer: string
  /**
   * Date and time of the transaction
   */
  date: string
  /**
   * Amount of the transaction
   */
  amount: number
  /**
   * Currency code (e.g., XOF)
   */
  currency: string
  /**
   * Type of transaction
   */
  type: 'collect' | 'transfer' | 'giftcard'
  /**
   * Status of the transaction
   */
  status: 'success' | 'failed' | 'pending' | 'processing'
  /**
   * Date and time of the transaction creation
   */
  created_at: string
  /**
   * Image URL of the payer provider
   */
  payer_provider_image_url?: string
  /**
   * Image URL of the beneficiary provider
   */
  beneficiary_provider_image_url?: string
  [k: string]: any
}
