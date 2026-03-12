export type NotificationSeverity = 'critique' | 'attention' | 'success' | 'info'
export type NotificationCategory = 'portefeuille' | 'transaction' | 'kyc'

export type NotificationUemoa = {
  id: string
  title: string
  message: string
  severity: NotificationSeverity
  category: NotificationCategory
  time_label: string
  is_read: boolean
}
