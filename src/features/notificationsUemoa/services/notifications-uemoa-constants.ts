import type { NotificationSeverity, NotificationCategory, NotificationUemoa } from './notifications-uemoa-type'

export const NotificationsUemoaRouteApi = {
  default: '/admin/api/v1/notifications/uemoa',
} as const

// ─── Style config ─────────────────────────────────────────────────────────────

export const NOTIFICATION_SEVERITY_CONFIG: Record<
  NotificationSeverity,
  { borderColor: string; iconBg: string; iconColor: string }
> = {
  critique: {
    borderColor: '#ef4444',
    iconBg: '#FEE2E2',
    iconColor: '#ef4444',
  },
  attention: {
    borderColor: '#f97316',
    iconBg: '#FEF1E8',
    iconColor: '#f97316',
  },
  success: {
    borderColor: '#22c55e',
    iconBg: '#E9F9F3',
    iconColor: '#22c55e',
  },
  info: {
    borderColor: '#3b82f6',
    iconBg: '#EFF6FF',
    iconColor: '#3b82f6',
  },
}

export const NOTIFICATION_CATEGORY_LABEL: Record<NotificationCategory, string> = {
  portefeuille: 'Portefeuille',
  transaction: 'Transaction',
  kyc: 'KYC',
}

// ─── Mock data ────────────────────────────────────────────────────────────────

export const NOTIFICATIONS_UEMOA_MOCK: NotificationUemoa[] = [
  {
    id: '1',
    title: 'Solde critique - Niger',
    message: 'Le solde du portefeuille Niger est passe sous le seuil minimum (45M XOF)',
    severity: 'critique',
    category: 'portefeuille',
    time_label: 'Il y a 5 min',
    is_read: false,
  },
  {
    id: '2',
    title: 'KYC en attente',
    message: '3 nouvelles demandes de verification KYC necessitent votre attention',
    severity: 'attention',
    category: 'kyc',
    time_label: 'Il y a 15 min',
    is_read: false,
  },
  {
    id: '3',
    title: 'Transaction validee',
    message: 'La transaction TRX-045789 de 2.5M XOF a ete completee avec succes',
    severity: 'success',
    category: 'transaction',
    time_label: 'Il y a 30 min',
    is_read: false,
  },
  {
    id: '4',
    title: 'Alerte AML',
    message: 'Une transaction suspecte a ete detectee sur le corridor SN-ML',
    severity: 'critique',
    category: 'kyc',
    time_label: 'Il y a 1 h',
    is_read: true,
  },
  {
    id: '5',
    title: 'Solde faible - Togo',
    message: 'Le portefeuille Togo approche du seuil minimum (52M XOF / Min 50M)',
    severity: 'attention',
    category: 'portefeuille',
    time_label: 'Il y a 2 h',
    is_read: true,
  },
  {
    id: '6',
    title: 'Nouveau corridor actif',
    message: 'Le corridor CI-GW a ete active avec succes par un administrateur',
    severity: 'info',
    category: 'transaction',
    time_label: 'Il y a 3 h',
    is_read: true,
  },
]
