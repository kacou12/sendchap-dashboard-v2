// import { env } from '@/config/env'
import axios from '@/core/config/axios'
import { Http } from '@/core/config/http'
import { AuthRouteApi } from './auth-constants'
import type { AdminPolicyResponse, LoginRequest, LoginResponse } from './auth-type'
import { getBearerToken } from './auth-util'
import { AdminsRouteApi } from '@/features/admins/services/admins-constants'

export async function loginApi(data: LoginRequest) {
  // if (import.meta.env.VITE_MOCK_API == 'true') {
  //   // TODO: remove this once you have auth
  //   return { data: mockReponse.login } as any
  // }

  return await axios.post<SuccessResponse<LoginResponse>>(
    AuthRouteApi.login,
    data,
    //  {
    // headers: {
    //   'Device-Id': getDeviceId(),
    //   'Access-Control-Allow-Origin': '*',
    // },
    // }
  )
}

export async function refreshTokenApi() {
  // return await axios.post<SuccessResponse<RefreshTokenResponse>>('/admin/api/v1/auth/refresh-token')
  return await axios.post<string>('/admin/api/v1/auth/refresh-token')
}
export async function fetchAdminPoliciesByRoleIdApi(roleId: string) {
  // const res = await Http.get<AdminPolicyResponse[]>(`/admin/api/v1/policies/role/${roleId}`)
  //  Promise<SuccessResponse<PaginationResponse<AdminPolicyResponse>> | undefined>

  const res = await Http.get<SuccessResponse<PaginationResponse<AdminPolicyResponse>>>(
    AdminsRouteApi.getPolicy(roleId),
  )

  return res
}

export async function logoutApi() {
  return await axios.delete(
    AuthRouteApi.logout,
    // {
    //   accessToken: getAccessToken(),
    // },
    {
      headers: {
        // 'Device-Id': getDeviceId(),
        Authorization: getBearerToken(),
      },
    },
  )
}
