import type { Continent } from '@/shared/types/continent.types'

/**
 * Configuration de la disponibilité des routes par continent
 * Les routes sont définies pour chaque continent où elles sont disponibles
 */
export const ROUTE_AVAILABILITY: Record<string, Continent[]> = {
  // === Routes communes (tous les continents) ===
  dashboard: ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'users-management': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'users-without-otp': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'user-verification': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'recent-transactions': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'daily-transactions-report': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'transactions-management': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'users-management-user': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'recent-transactions-user': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],

  // === Administration (tous) ===
  administration: ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'profil-admin': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'admin-roles-managment': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'admin-add-role': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'admin-update-role': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'administration-user': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  notifications: ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],

  // === Configuration (tous) ===
  countries: ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  providers: ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  issuers: ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  settings: ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'issuer-provider-rate': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'admin-alerts': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],
  'operation-logs': ['afrique', 'europe', 'amerique', 'asie', 'oceanie'],

  // === Routes spécifiques Afrique ===
  'gift-card-management': ['afrique', 'europe'],
  'aggregator-switch': ['afrique', 'europe'],
  benefit: ['afrique'],
  'benefit-current-month': ['afrique'],
  'benefit-past-months': ['afrique'],
  'recent-refund-transactions': ['afrique', 'europe'],
  'recent-in-progess-withdrawal-transactions': ['afrique', 'europe'],
  'recent-in-pending-withdrawal-transactions': ['afrique', 'europe'],
  'airtimes-transactions': ['afrique', 'europe'],

  // === Routes spécifiques Europe (remittance) ===
  // À ajouter selon vos besoins
  // 'remittance-stats': ['europe'],
  // 'cross-border-transfers': ['europe'],
  // 'european-compliance': ['europe'],

  // === Routes spécifiques Amérique ===
  // À ajouter plus tard
  // 'american-feature': ['amerique'],

  // === Routes spécifiques Asie ===
  // À ajouter plus tard
  // 'asian-feature': ['asie'],

  // === Routes spécifiques Océanie ===
  // À ajouter plus tard
  // 'oceania-feature': ['oceanie'],
} as const

/**
 * Continent par défaut (utilisé pour les redirections)
 */
export const DEFAULT_CONTINENT: Continent = 'afrique'
