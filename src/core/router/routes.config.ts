import type { Region } from '@/core/config/region/region.types'

/**
 * Configuration de la disponibilité des routes par région monétaire
 */
export const ROUTE_AVAILABILITY: Record<string, Region[]> = {
  // === Routes communes (toutes régions) ===
  dashboard: ['uemoa', 'cemac', 'europe', 'canada'],
  'users-management': ['uemoa', 'cemac', 'europe', 'canada'],
  'users-without-otp': ['uemoa', 'cemac', 'europe', 'canada'],
  'user-verification': ['uemoa', 'cemac', 'europe', 'canada'],
  'recent-transactions': ['uemoa', 'cemac', 'europe', 'canada'],
  'daily-transactions-report': ['uemoa', 'cemac', 'europe', 'canada'],
  'transactions-management': ['uemoa', 'cemac', 'europe', 'canada'],
  'users-management-user': ['uemoa', 'cemac', 'europe', 'canada'],
  'recent-transactions-user': ['uemoa', 'cemac', 'europe', 'canada'],

  // === Administration (toutes régions) ===
  administration: ['uemoa', 'cemac', 'europe', 'canada'],
  'profil-admin': ['uemoa', 'cemac', 'europe', 'canada'],
  'admin-roles-managment': ['uemoa', 'cemac', 'europe', 'canada'],
  'admin-add-role': ['uemoa', 'cemac', 'europe', 'canada'],
  'admin-update-role': ['uemoa', 'cemac', 'europe', 'canada'],
  'administration-user': ['uemoa', 'cemac', 'europe', 'canada'],
  notifications: ['uemoa', 'cemac', 'europe', 'canada'],

  // === Configuration (toutes régions) ===
  countries: ['uemoa', 'cemac', 'europe', 'canada'],
  providers: ['uemoa', 'cemac', 'europe', 'canada'],
  issuers: ['uemoa', 'cemac', 'europe', 'canada'],
  settings: ['uemoa', 'cemac', 'europe', 'canada'],
  'issuer-provider-rate': ['uemoa', 'cemac', 'europe', 'canada'],
  'admin-alerts': ['uemoa', 'cemac', 'europe', 'canada'],
  'operation-logs': ['uemoa', 'cemac', 'europe', 'canada'],

  // === Routes spécifiques CFA (UEMOA + CEMAC + Europe) ===
  'gift-card-management': ['uemoa', 'cemac', 'europe'],
  'aggregator-switch': ['uemoa', 'cemac', 'europe'],
  'recent-refund-transactions': ['uemoa', 'cemac', 'europe'],
  'recent-in-progess-withdrawal-transactions': ['uemoa', 'cemac', 'europe'],
  'recent-in-pending-withdrawal-transactions': ['uemoa', 'cemac', 'europe'],
  'airtimes-transactions': ['uemoa', 'cemac', 'europe'],

  // === Export (toutes régions) ===
  export: ['uemoa', 'cemac', 'europe', 'canada'],

  // === Overview UEMOA uniquement ===
  'overview-uemoa': ['uemoa'],
  'repartition-uemoa': ['uemoa'],
  'savings-account': ['uemoa'],

  // === Routes spécifiques UEMOA + CEMAC uniquement ===
  benefit: ['uemoa', 'cemac'],
  'benefit-current-month': ['uemoa', 'cemac'],
  'benefit-past-months': ['uemoa', 'cemac'],
} as const

/**
 * Région par défaut (utilisée pour les redirections)
 */
export const DEFAULT_REGION: Region = 'uemoa'
