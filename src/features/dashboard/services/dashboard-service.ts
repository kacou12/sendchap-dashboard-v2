import type { DashboardFiltersPayload } from '@/core/constants/global.type'
import type { DashboardResponse } from './dashboard-alpha-type'
import { fetchFiltersDashboardApi } from './dashboard-api'
import {
  getProviderColor,
  setDefaultProviderColor,
  setProviderColor,
} from '@/features/auth/services/auth-util'

const defaultProviderColor = [
  {
    name: 'mtn',
    color: '#ffc403',
  },
  {
    name: 'orange',
    color: '#f58220',
  },
  {
    name: 'moov',
    color: '#005ca8',
  },
  {
    name: 'wave',
    color: '#1dc8ff',
  },
]

export async function fetchFiltersDashboard(
  payload: DashboardFiltersPayload,
): Promise<DashboardResponse | undefined> {
  try {
    let res = await fetchFiltersDashboardApi({
      payload,
    })
    if (res!.data!.monthly_chart == null) {
      res!.data!.monthly_chart = []
    }
    if (res!.data!.recent_transactions == null) {
      res!.data!.recent_transactions = []
    }

    for (let index = 0; index < res!.data!.providers.collect.length; index++) {
      const element = res!.data!.providers.collect[index]
      if (!getProviderColor(element!.provider_name.toLowerCase())) {
        const finded = defaultProviderColor.find((el) => {
          if (el.name.toLowerCase() === element!.provider_name.toLowerCase()) {
            return el
          }
        })
        if (finded) {
          setDefaultProviderColor(element!.provider_name.toLowerCase(), finded.color)
        } else {
          setProviderColor(element!.provider_name.toLowerCase())
        }
      }
    }

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
