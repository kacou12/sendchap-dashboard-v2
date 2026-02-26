import type { UserFiltersPayload } from '@/core/constants/global.type'
import { fetchFiltersUsersUemoaApi } from './user-uemoa-api'
import type { UserUemoaResponse } from './user-uemoa-type'

export async function fetchFiltersUsersUemoa(
  payload: UserFiltersPayload & { country_filter?: string },
): Promise<PaginationWithMetaDataV1Response<UserUemoaResponse> | undefined> {
  try {
    const res = await fetchFiltersUsersUemoaApi({
      payload,
    })

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
