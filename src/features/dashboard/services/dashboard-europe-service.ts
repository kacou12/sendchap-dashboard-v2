import type { DashboardFiltersPayload } from '@/core/constants/global.type'
import type { DashboardRemittanceResponse } from './dashboard-europe-type'
import { fetchFiltersDashboardEuropeApi } from './dashboard-api'

export async function fetchFiltersDashboardEurope(
  payload: DashboardFiltersPayload,
): Promise<DashboardRemittanceResponse | undefined> {
  try {
    const res = await fetchFiltersDashboardEuropeApi({
      payload,
    })

    return res?.data
  } catch (error: any) {
    throw Error(error.response?.data?.message || 'Failed to fetch europe dashboard data')
  }
}
