import { Http } from '@/core/config/http'
import type { DashboardResponse } from './dashboard-alpha-type'
import { DashboardRouteApi } from './dashboard-constants'
import type { DashboardRemittanceResponse } from './dashboard-remittance-type'
import type { DashboardFiltersPayload, DashboardFiltersRequest } from '@/core/constants/global.type'
import { dashboardRemittanceMockResponse } from '../mocks/mock-dashboard-remittance.response'

export async function fetchFiltersDashboardApi({
  payload,
}: {
  payload: DashboardFiltersPayload
}): Promise<SuccessResponse<DashboardResponse> | undefined> {
  // Same dates

  payload.dates![0]?.setHours(0, 0, 0, 0)
  payload.dates![1]?.setHours(23, 59, 59, 59)

  let formatPayload: DashboardFiltersRequest

  if (payload.period === 'custom') {
    formatPayload = {
      start_date: payload.dates![0]?.toISOString().split('T')[0],
      end_date: payload.dates![1]?.toISOString().split('T')[0],
      country_id: payload.country_id,
      period: payload.period,
    }
  } else {
    formatPayload = {
      period: payload.period,
      country_id: payload.country_id,
      end_date: undefined,
      start_date: undefined,
    }
  }

  // const formatPayload: DashboardFiltersRequest = {
  //   start_date: '2025-04-20T00:00:00.000Z',
  //   end_date: '2025-04-21T23:59:59.059Z',
  //   country_iso_code: 'CI',
  // }

  const result = await Http.get<SuccessResponse<DashboardResponse>>(
    DashboardRouteApi.default,
    formatPayload,
  )

  return result
}

export async function fetchFiltersDashboardRemittanceApi({
  payload,
}: {
  payload: DashboardFiltersPayload
}): Promise<SuccessResponse<DashboardRemittanceResponse> | undefined> {
  // Mock mode check
  if (import.meta.env.VITE_MOCK_API == 'true') {
    return Promise.resolve({
      success: true,
      data: dashboardRemittanceMockResponse,
      message: 'Success',
    } as SuccessResponse<DashboardRemittanceResponse>)
  }

  // Format dates
  payload.dates![0]?.setHours(0, 0, 0, 0)
  payload.dates![1]?.setHours(23, 59, 59, 59)

  let formatPayload: DashboardFiltersRequest

  if (payload.period === 'custom') {
    formatPayload = {
      start_date: payload.dates![0]?.toISOString().split('T')[0],
      end_date: payload.dates![1]?.toISOString().split('T')[0],
      country_id: payload.country_id,
      period: payload.period,
    }
  } else {
    formatPayload = {
      period: payload.period,
      country_id: payload.country_id,
      end_date: undefined,
      start_date: undefined,
    }
  }

  const result = await Http.get<SuccessResponse<DashboardRemittanceResponse>>(
    DashboardRouteApi.remittance, // You'll need to add this route
    formatPayload,
  )

  return result
}
