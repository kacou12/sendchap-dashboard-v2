// import { env } from '@/config/env'

import { Http } from '@/core/config/http'
import { UserRouteApi } from './user-constants'
import type {
  FullUserResponse,
  UserResponse,
  UsersStatsResponse,
  UserUpdatePayload,
} from './user-type'
import type { UserFiltersPayload } from '@/core/constants/global.type'
import { UsersStatsMockResponse } from '../mocks/user-stats.mock.response'

// export async function fetchUsersApi(
//   page: number,
// ): Promise<SuccessResponse<PaginationResponse<UserResponse>> | undefined> {
//   const result = await Http.get<SuccessResponse<PaginationResponse<UserResponse>>>(
//     UserRouteApi.search,
//     {
//       page,
//     },
//   )
//   return result
// }

export async function fetchFiltersUsersApi({
  payload,
}: {
  payload: UserFiltersPayload
}): Promise<SuccessResponse<PaginationWithMetaDataV1Response<UserResponse>> | undefined> {
  const result = await Http.post<SuccessResponse<PaginationWithMetaDataV1Response<UserResponse>>>(
    UserRouteApi.search,
    payload,
  )
  return result
}
export async function fetchUserByIdApi({
  id,
}: {
  id: string
}): Promise<SuccessResponse<FullUserResponse> | undefined> {
  return await Http.get<SuccessResponse<FullUserResponse>>(UserRouteApi.getOne(id))
}
export async function fetchUsersStatsApi({
  country_id,
}: {
  country_id: string
}): Promise<SuccessResponse<UsersStatsResponse> | undefined> {
  if (import.meta.env.VITE_MOCK_API == 'true') {
    return Promise.resolve(UsersStatsMockResponse)
  }
  return await Http.get<SuccessResponse<UsersStatsResponse>>(`${UserRouteApi.getStats}`, {
    country_id,
  })
}

export async function updateUserApi({
  id,
  data,
}: {
  id: string
  data: UserUpdatePayload
}): Promise<SuccessResponse<any> | undefined> {
  return await Http.put<SuccessResponse<any>>(`${UserRouteApi.default}/${id}`, data)
}
