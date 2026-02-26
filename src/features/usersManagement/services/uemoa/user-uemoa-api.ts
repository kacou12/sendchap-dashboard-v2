import type { UserFiltersPayload } from '@/core/constants/global.type'
import { Http } from '@/core/config/http'
import { userUemoaMockResponse } from '../../mocks/user-uemoa.mock.response'
import type { UserUemoaResponse } from './user-uemoa-type'

export const UserUemoaRouteApi = {
  search: '/admin/api/v1/user/uemoa/search',
  default: '/admin/api/v1/user/uemoa',
}

export async function fetchFiltersUsersUemoaApi({
  payload,
}: {
  payload: UserFiltersPayload & { country_filter?: string }
}): Promise<SuccessResponse<PaginationWithMetaDataV1Response<UserUemoaResponse>> | undefined> {
  if (import.meta.env.VITE_MOCK_API == 'true') {
    return Promise.resolve({
      success: true,
      data: userUemoaMockResponse,
      message: 'Success',
    } as SuccessResponse<PaginationWithMetaDataV1Response<UserUemoaResponse>>)
  }

  const result = await Http.post<
    SuccessResponse<PaginationWithMetaDataV1Response<UserUemoaResponse>>
  >(UserUemoaRouteApi.search, payload)
  return result
}
