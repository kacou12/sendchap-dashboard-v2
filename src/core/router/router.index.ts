// core/router/index.ts
import { DEFAULT_REGION } from './routes.config'
import { AppRoute } from '@/core/constants/app-route'
import { createRouter, createWebHistory } from 'vue-router'
import { requiresAuth } from './guards'
import DefaultLayout from '@/shared/layouts/DefaultLayout.vue'

// Import des routes par feature
import { authRecordRoutes } from '@/features/auth/routes/auth-record.routes'
import { dashboardRecordRoutes } from '@/features/dashboard/routes/dashboard-record.routes'
import { adminsRecordRoutes } from '@/features/admins/routes/admins-record.routes'
import { countriesRecordRoutes } from '@/features/countries/routes/countries-record.routes'
import { usersManagementRecordRoutes } from '@/features/usersManagement/routes/users-management-record.routes'
import { transactionsRecordRoutes } from '@/features/transactions/routes/transactions-record.routes'
import { switchAggregatorsRecordRoutes } from '@/features/switchAggregators/routes/switch-aggregators-record.routes'
import { countriesUemoaRecordRoutes } from '@/features/countriesUemoa/routes/countries-uemoa-record.routes'
import { corridorsRecordRoutes } from '@/features/corridors/routes/corridors-record.routes'
import { aggregatorRatesRecordRoutes } from '@/features/aggregatorRates/routes/aggregator-rates-record.routes'
import { horsUemoaRecordRoutes } from '@/features/horsUemoa/routes/hors-uemoa-record.routes'
import { conformityRecordRoutes } from '@/features/conformity/routes/conformity-record.routes'
import { exportRecordRoutes } from '@/features/export/routes/export-record.routes'
import { overviewUemoaRecordRoutes } from '@/features/overviewUemoa/routes/overview-uemoa-record.routes'
import { repartitionUemoaRecordRoutes } from '@/features/repartitionUemoa/routes/repartition-uemoa-record.routes'
import { savingsAccountRecordRoutes } from '@/features/savingsAccount/routes/savings-account-record.routes'
import { giftCardManagementRecordRoutes } from '@/features/giftCardManagement/routes/gift-card-record.routes'
import { reportsUemoaRecordRoutes } from '@/features/reportsUemoa/routes/reports-uemoa-record.routes'
import { walletUemoaRecordRoutes } from '@/features/walletUemoa/routes/wallet-uemoa-record.routes'
import { notificationsUemoaRecordRoutes } from '@/features/notificationsUemoa/routes/notifications-uemoa-record.routes'
import { settingsUemoaRecordRoutes } from '@/features/settingsUemoa/routes/settings-uemoa-record.routes'
// import { usersRoutes } from '@/features/users/routes'
// import { transactionsRoutes } from '@/features/transactions/routes'
// import { administrationRoutes } from '@/features/administration/routes'
// import { notificationsRoutes } from '@/features/notifications/routes'
// import { providersRoutes } from '@/features/providers/routes'
// import { giftCardRoutes } from '@/features/gift-card/routes'
// import { countriesRoutes } from '@/features/countries/routes'
// import { issuersRoutes } from '@/features/issuers/routes'
// import { settingsRoutes } from '@/features/settings/routes'
// import { benefitsRoutes } from '@/features/benefits/routes'
// import { aggregatorSwitchRoutes } from '@/features/aggregator-switch/routes'
// import { adminAlertsRoutes } from '@/features/admin-alerts/routes'
// import { operationLogsRoutes } from '@/features/operation-logs/routes'
// import { issuerProviderRateRoutes } from '@/features/issuer-provider-rate/routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE_API_URL),
  scrollBehavior(_, __, ___) {
    return { top: 0 }
  },
  routes: [
    // Routes publiques (auth)
    ...authRecordRoutes,

    // Redirection racine vers la sélection de région
    {
      path: '/',

      redirect: () => ({
        name: AppRoute.REGION_SELECTION.name,
      }),
    },

    // Routes avec scope
    {
      path: '/:scope(uemoa|europe|cemac|canada)',
      component: DefaultLayout,
      meta: { layout: 'DefaultLayout', requiresAuth: true, requiresScope: true },
      redirect: (to) => ({
        name: AppRoute.DASHBOARD.name,
        params: { scope: to.params.scope || DEFAULT_REGION },
      }),
      children: [
        ...dashboardRecordRoutes,
        ...usersManagementRecordRoutes,
        ...adminsRecordRoutes,
        ...countriesRecordRoutes,
        ...transactionsRecordRoutes,
        ...switchAggregatorsRecordRoutes,
        ...countriesUemoaRecordRoutes,
        ...corridorsRecordRoutes,
        ...aggregatorRatesRecordRoutes,
        ...horsUemoaRecordRoutes,
        ...conformityRecordRoutes,
        ...exportRecordRoutes,
        ...overviewUemoaRecordRoutes,
        ...repartitionUemoaRecordRoutes,
        ...savingsAccountRecordRoutes,
        ...giftCardManagementRecordRoutes,
        ...reportsUemoaRecordRoutes,
        ...walletUemoaRecordRoutes,
        ...notificationsUemoaRecordRoutes,
        ...settingsUemoaRecordRoutes,
      ],
    },
  ],
})

router.beforeEach(requiresAuth)

export default router
