import type { RouteRecordRaw } from 'vue-router'
import CountriesView from '../views/CountriesView.vue'
import { countriesAppRoutes } from './countries-app.routes'

export const countriesRecordRoutes: RouteRecordRaw[] = [
  {
    path: countriesAppRoutes.COUNTRIES.path,
    name: countriesAppRoutes.COUNTRIES.name,
    component: CountriesView,
    meta: { requiresAuth: false },
  },
]
