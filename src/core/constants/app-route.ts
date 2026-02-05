import { adminsAppRoutes } from '@/features/admins/routes/admins-app.routes'
import { authAppRoutes } from '@/features/auth/routes/auth-app.routes'
import { countriesAppRoutes } from '@/features/countries/routes/countries-app.routes'
import { dashboardAppRoutes } from '@/features/dashboard/routes/dashboard-app.routes'
// import { AdminAlertsRouteApi } from '@/services/admin-alerts/admin-alerts-constants'
// import { AdminRouteApi } from '@/services/admin/admin-constants'
// import { BenefitRouteApi } from '@/services/benefit/benefit-constants'
// import { CountryRouteApi } from '@/services/country/country-constants'
// import { GiftCardRouteApi } from '@/services/giftcard/giftcard-constants'
// import { IssuerProviderRateRouteApi } from '@/services/issuer-provider-rate/Issuer-provider-rate-constants'
// import { IssuerRouteApi } from '@/services/issuers/issuer-constants'
// import { NotificationsRouteApi } from '@/services/notifications/notification-constants'
// import { OperationLogRouteApi } from '@/services/operation-logs/operation-log-constants'
// import {
//   ProviderRouteApi,
//   ProviderServiceAvailibilityRouteApi,
// } from '@/services/providers/provider-constants'
// import { SettingsRouteApi } from '@/services/settings/settings-constants'
// import { TransactionRouteApi } from '@/services/transactions/transaction-constants'
// import { UserVerificationRouteApi } from '@/services/user-verification/user-verification-constants'
// import { UserRouteApi } from '@/services/users/user-constants'

export interface RouteDetail {
  name: string
  path: string
  v1_object: string | null
}

export const AppRoute = {
  // Auth (Note: assurez-vous que authAppRoutes respecte aussi la structure RouteDetail)
  ...authAppRoutes,

  // Dashboard
  ...dashboardAppRoutes,

  // Users
  // USERS_MANAGEMENT: {
  //   name: 'users-management',
  //   path: '/users-management',
  //   v1_object: UserRouteApi.search,
  // },
  // USERS_MANAGEMENT_WITHOUT_OTP: {
  //   name: 'users-without-otp',
  //   path: '/users-without-otp',
  //   v1_object: UserRouteApi.search,
  // },
  // USER_VERIFICATION: {
  //   name: 'user-verification',
  //   path: '/user-verification',
  //   v1_object: UserVerificationRouteApi.default,
  // },
  // USERS_MANAGEMENT_USER: {
  //   name: 'users-management-user',
  //   path: '/users-management/user/:id',
  //   v1_object: UserRouteApi.getOneName,
  // },

  // Benefits
  // BENEFIT: {
  //   name: 'benefit',
  //   path: '/benefit',
  //   v1_object: BenefitRouteApi.profitSummary,
  // },
  // BENEFIT_CURRENT_MONTH: {
  //   name: 'benefit-current-month',
  //   path: '/benefit-current-month',
  //   v1_object: BenefitRouteApi.profitSummary,
  // },
  // BENEFIT_PAST_MONTHS: {
  //   name: 'benefit-past-months',
  //   path: '/benefit-past-months',
  //   v1_object: BenefitRouteApi.profitSummary,
  // },

  // Transactions
  // RECENT_TRANSACTIONS: {
  //   name: 'recent-transactions',
  //   path: '/recent-transactions',
  //   v1_object: TransactionRouteApi.default,
  // },
  // DAILY_TRANSACTIONS_REPORT: {
  //   name: 'daily-transactions-report',
  //   path: '/daily-transactions-report',
  //   v1_object: TransactionRouteApi.default,
  // },
  // AIRTIMES_TRANSACTIONS: {
  //   name: 'airtimes-transactions',
  //   path: '/airtimes-transactions',
  //   v1_object: TransactionRouteApi.default,
  // },
  // RECENT_REFUND_TRANSACTIONS: {
  //   name: 'recent-refund-transactions',
  //   path: '/recent-refund-transactions',
  //   v1_object: TransactionRouteApi.default,
  // },
  // RECENT_IN_PROGESS_WITHDRAWAL_TRANSACTIONS: {
  //   name: 'recent-in-progess-withdrawal-transactions',
  //   path: '/recent-in-progess-withdrawal-transactions',
  //   v1_object: TransactionRouteApi.default,
  // },
  // RECENT_IN_PENDING_WITHDRAWAL_TRANSACTIONS: {
  //   name: 'recent-in-pending-withdrawal-transactions',
  //   path: '/recent-in-pending-withdrawal-transactions',
  //   v1_object: TransactionRouteApi.default,
  // },
  // RECENT_TRANSACTIONS_USER: {
  //   name: 'recent-transactions-user',
  //   path: '/recent-transactions/user/:id',
  //   v1_object: TransactionRouteApi.getOneName,
  // },
  // TRANSACTIONS_MANAGEMENT: {
  //   name: 'transactions-management',
  //   path: '/transactions-management',
  //   v1_object: TransactionRouteApi.default,
  // },

  // Administration

  ...adminsAppRoutes,
  // ADMINISTRATION: {
  //   name: 'administration',
  //   path: '/administration',
  //   v1_object: AdminRouteApi.adminsFilter,
  // },
  // ADMINISTRATION_USER: {
  //   name: 'administration-user',
  //   path: '/administration/user/:id',
  //   v1_object: AdminRouteApi.getOneName,
  // },
  // PROFIL_ADMIN: {
  //   name: 'profil-admin',
  //   path: '/profil-admin',
  //   v1_object: AdminRouteApi.getOneName,
  // },
  // ADMIN_ROLES_MANAGEMENT: {
  //   name: 'admin-roles-managment',
  //   path: '/admin-roles-managment',
  //   v1_object: AdminRouteApi.policy,
  // },
  // ADMIN_ADD_ROLE: {
  //   name: 'admin-add-role',
  //   path: '/admin-add-role',
  //   v1_object: AdminRouteApi.role,
  // },
  // ADMIN_UPDATE_ROLE: {
  //   name: 'admin-update-role',
  //   path: '/admin-update-role/:id',
  //   v1_object: AdminRouteApi.role,
  // },

  // Notifications
  // NOTIFICATIONS: {
  //   name: 'notifications',
  //   path: '/notifications',
  //   v1_object: NotificationsRouteApi.default,
  // },

  // Gift Card
  // GIFT_CARD_MANAGEMENT: {
  //   name: 'gift-card-management',
  //   path: '/gift-card-management',
  //   v1_object: GiftCardRouteApi.getAllTranxactions,
  // },

  // Aggregator
  // AGGREGATOR_SWITCH: {
  //   name: 'aggregator-switch',
  //   path: '/aggregator-switch',
  //   v1_object: ProviderServiceAvailibilityRouteApi.default,
  // },

  // Providers
  // PROVIDERS: {
  //   name: 'providers',
  //   path: '/providers',
  //   v1_object: ProviderRouteApi.default,
  // },

  // Countries
  ...countriesAppRoutes,
  // COUNTRIES: {
  //   name: 'countries',
  //   path: '/countries',
  //   v1_object: CountryRouteApi.default,
  // },

  // Issuers
  // ISSUERS: {
  //   name: 'issuers',
  //   path: '/issuers',
  //   v1_object: IssuerRouteApi.default,
  // },
  // ISSUER_PROVIDER_RATE: {
  //   name: 'issuer-provider-rate',
  //   path: '/issuer-provider-rate',
  //   v1_object: IssuerProviderRateRouteApi.default,
  // },

  // Settings
  // SETTINGS: {
  //   name: 'settings',
  //   path: '/settings',
  //   v1_object: SettingsRouteApi.default,
  // },

  // Admin Alerts
  // ADMIN_ALERTS: {
  //   name: 'admin-alerts',
  //   path: '/admin-alerts',
  //   v1_object: AdminAlertsRouteApi.default,
  // },

  // Operation Logs
  // OPERATION_LOGS: {
  //   name: 'operation-logs',
  //   path: '/operation-logs',
  //   v1_object: OperationLogRouteApi.default,
  // },
} as const satisfies Record<string, RouteDetail>
