import type { DashboardFiltersPayload } from '@/core/constants/global.type'
import type { DashboardRemittanceResponse } from './dashboard-remittance-type'
import { fetchFiltersDashboardRemittanceApi } from './dashboard-api'

export async function fetchFiltersDashboardRemittance(
  payload: DashboardFiltersPayload,
): Promise<DashboardRemittanceResponse | undefined> {
  try {
    const res = await fetchFiltersDashboardRemittanceApi({
      payload,
    })

    return res?.data
  } catch (error: any) {
    throw Error(error.response?.data?.message || 'Failed to fetch remittance dashboard data')
  }
}
