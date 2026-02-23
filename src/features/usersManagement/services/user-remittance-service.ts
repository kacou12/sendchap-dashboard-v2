import type { UserFiltersPayload } from '@/core/constants/global.type'
import { fetchFiltersUsersRemittanceApi } from './user-remittance-api'
import type { UserRemittanceResponse } from './user-type'

export async function fetchFiltersUsersRemittance(
  payload: UserFiltersPayload & { country_filter?: string },
): Promise<PaginationWithMetaDataV1Response<UserRemittanceResponse> | undefined> {
  try {
    const res = await fetchFiltersUsersRemittanceApi({
      payload,
    })

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
