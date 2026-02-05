// core/router/index.ts
import { DEFAULT_CONTINENT } from './routes.config'
import { AppRoute } from '@/core/constants/app-route'
import { createRouter, createWebHistory } from 'vue-router'
import { requiresAuth } from './guards'
import DefaultLayout from '@/shared/layouts/DefaultLayout.vue'

// Import des routes par feature
import { authRecordRoutes } from '@/features/auth/routes/auth-record.routes'
import { dashboardRecordRoutes } from '@/features/dashboard/routes/dashboard-record.routes'
import { adminsRecordRoutes } from '@/features/admins/routes/admins-record.routes'
import { countriesRecordRoutes } from '@/features/countries/routes/countries-record.routes'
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

    // Redirection racine
    {
      path: '/',
      redirect: () => ({
        name: AppRoute.DASHBOARD.name,
        params: { scope: DEFAULT_CONTINENT },
      }),
    },

    // Routes avec scope
    {
      path: '/:scope(afrique|europe|amerique|asie|oceanie)',
      component: DefaultLayout,
      meta: { layout: 'DefaultLayout', requiresAuth: true, requiresScope: true },
      redirect: (to) => ({
        name: AppRoute.DASHBOARD.name,
        params: { scope: to.params.scope || DEFAULT_CONTINENT },
      }),
      children: [
        ...dashboardRecordRoutes,
        // ...usersRoutes,
        // ...transactionsRoutes,
        ...adminsRecordRoutes,
        // ...notificationsRoutes,
        // ...providersRoutes,
        // ...giftCardRoutes,
        ...countriesRecordRoutes,
        // ...issuersRoutes,
        // ...settingsRoutes,
        // ...benefitsRoutes,
        // ...aggregatorSwitchRoutes,
        // ...adminAlertsRoutes,
        // ...operationLogsRoutes,
        // ...issuerProviderRateRoutes,
      ],
    },
  ],
})

router.beforeEach(requiresAuth)

export default router
