import type { UserFiltersPayload } from '@/core/constants/global.type'
import { fetchFiltersUsersEuropeApi } from './user-europe-api'
import type { UserRemittanceResponse } from '../user-type'

export async function fetchFiltersUsersEurope(
  payload: UserFiltersPayload & { country_filter?: string },
): Promise<PaginationWithMetaDataV1Response<UserRemittanceResponse> | undefined> {
  try {
    const res = await fetchFiltersUsersEuropeApi({
      payload,
    })

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
