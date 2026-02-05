// import type { AdminFiltersPayload } from './country-type'

import type { DashboardFiltersPayload } from '@/core/constants/global.type'

export const dashboardQueryKeys = {
  // admins: (country: string) => ['admins', country],
  dashboards: ['dashboard'],
  dashboardsFilters: (payload: DashboardFiltersPayload) => [
    'dashboards',
    { dates: payload.dates },
    { country_id: payload.country_id },
    // { country_iso_code: payload.country_iso_code },
  ],
  dashboardsRemittance: ['dashboard-remittance'],
  dashboardsRemittanceFilters: (payload: DashboardFiltersPayload) => [
    'dashboards-remittance',
    { dates: payload.dates },
    { country_id: payload.country_id },
  ],
}
