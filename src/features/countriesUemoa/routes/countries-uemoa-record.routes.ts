import type { RouteRecordRaw } from 'vue-router'
import { countriesUemoaAppRoutes } from './countries-uemoa-app.routes'

export const countriesUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: countriesUemoaAppRoutes.COUNTRIES_UEMOA.path,
    name: countriesUemoaAppRoutes.COUNTRIES_UEMOA.name,
    component: () => import('../wrappers/CountriesUemoaWrapper.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
