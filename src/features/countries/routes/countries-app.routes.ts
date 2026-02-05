import type { RouteDetail } from '@/core/constants/app-route'
import { CountriesRouteApi } from '../services/countries-constants'
export const countriesAppRoutes = {
  COUNTRIES: {
    name: 'countries',
    path: 'countries',
    v1_object: CountriesRouteApi.default, // Rempli basé sur permission-constants.ts
  },
} as const satisfies Record<string, RouteDetail>
