import { adminsAppRoutes } from '@/features/admins/routes/admins-app.routes'
import { authAppRoutes } from '@/features/auth/routes/auth-app.routes'
import { countriesAppRoutes } from '@/features/countries/routes/countries-app.routes'
import { dashboardAppRoutes } from '@/features/dashboard/routes/dashboard-app.routes'
import { switchAggregatorsAppRoutes } from '@/features/switchAggregators/routes/switch-aggregators-app.routes'
import { countriesUemoaAppRoutes } from '@/features/countriesUemoa/routes/countries-uemoa-app.routes'
import { corridorsAppRoutes } from '@/features/corridors/routes/corridors-app.routes'
import { aggregatorRatesAppRoutes } from '@/features/aggregatorRates/routes/aggregator-rates-app.routes'
import { horsUemoaAppRoutes } from '@/features/horsUemoa/routes/hors-uemoa-app.routes'
import { transactionsAppRoutes } from '@/features/transactions/routes/transactions-app.routes'
import { usersManagementAppRoutes } from '@/features/usersManagement/routes/users-management-app.routes'
import { conformityAppRoutes } from '@/features/conformity/routes/conformity-app.routes'
import { exportAppRoutes } from '@/features/export/routes/export-app.routes'
import { overviewUemoaAppRoutes } from '@/features/overviewUemoa/routes/overview-uemoa-app.routes'
import { repartitionUemoaAppRoutes } from '@/features/repartitionUemoa/routes/repartition-uemoa-app.routes'
import { savingsAccountAppRoutes } from '@/features/savingsAccount/routes/savings-account-app.routes'
import { giftCardManagementAppRoutes } from '@/features/giftCardManagement/routes/gift-card-app.routes'
import { reportsUemoaAppRoutes } from '@/features/reportsUemoa/routes/reports-uemoa-app.routes'
import { walletUemoaAppRoutes } from '@/features/walletUemoa/routes/wallet-uemoa-app.routes'
import { notificationsUemoaAppRoutes } from '@/features/notificationsUemoa/routes/notifications-uemoa-app.routes'
import { settingsUemoaAppRoutes } from '@/features/settingsUemoa/routes/settings-uemoa-app.routes'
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

  // Users Management
  ...usersManagementAppRoutes,

  // Administration

  ...adminsAppRoutes,

  // Countries
  ...countriesAppRoutes,

  // Transactions
  ...transactionsAppRoutes,

  // Switch Agrégateurs
  ...switchAggregatorsAppRoutes,

  // Countries UEMOA
  ...countriesUemoaAppRoutes,

  // Corridors
  ...corridorsAppRoutes,

  // Aggregator Rates
  ...aggregatorRatesAppRoutes,

  // Hors UEMOA
  ...horsUemoaAppRoutes,

  // Conformity
  ...conformityAppRoutes,

  // Export
  ...exportAppRoutes,

  // Overview UEMOA
  ...overviewUemoaAppRoutes,

  // Repartition UEMOA
  ...repartitionUemoaAppRoutes,

  // Savings Account UEMOA
  ...savingsAccountAppRoutes,

  // Gift Card Management
  ...giftCardManagementAppRoutes,

  // Reports UEMOA
  ...reportsUemoaAppRoutes,

  // Wallet UEMOA
  ...walletUemoaAppRoutes,

  // Notifications UEMOA
  ...notificationsUemoaAppRoutes,

  // Settings UEMOA
  ...settingsUemoaAppRoutes,
} as const satisfies Record<string, RouteDetail>
