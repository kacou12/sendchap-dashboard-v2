import type { UserFiltersPayload } from '@/core/constants/global.type'
import { Http } from '@/core/config/http'
// import type { UserRemittanceResponse } from '@/shared/types/user.types'
import { userRemittanceMockResponse } from '../mocks/user-remittance.mock.response'
import type { UserRemittanceResponse } from './user-type'

export const UserRemittanceRouteApi = {
  search: '/admin/api/v1/user/remittance/search',
  default: '/admin/api/v1/user/remittance',
}

export async function fetchFiltersUsersRemittanceApi({
  payload,
}: {
  payload: UserFiltersPayload & { country_filter?: string }
}): Promise<SuccessResponse<PaginationWithMetaDataV1Response<UserRemittanceResponse>> | undefined> {
  if (import.meta.env.VITE_MOCK_API == 'true') {
    return Promise.resolve({
      success: true,
      data: userRemittanceMockResponse,
      message: 'Success',
    } as SuccessResponse<PaginationWithMetaDataV1Response<UserRemittanceResponse>>)
  }

  const result = await Http.post<
    SuccessResponse<PaginationWithMetaDataV1Response<UserRemittanceResponse>>
  >(UserRemittanceRouteApi.search, payload)
  return result
}
