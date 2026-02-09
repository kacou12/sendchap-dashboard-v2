// import { env } from '@/config/env'
import { Http } from '@/core/config/http'
import type { AdminPolicyPayload } from '@/features/auth/services/auth-type'
import type {
  AdminRoleRequest,
  AdminRoleUpdatePayload,
  PermissionRequest,
  RoleResponse,
} from './roles-type'
import { rolesRouteApi } from './roles-constants'

export async function createRoleAdminApi(
  data: AdminRoleRequest,
): Promise<SuccessResponse<any> | undefined> {
  const result = await Http.post<SuccessResponse<any>>(rolesRouteApi.role, data, {
    // headers: {
    //   'Device-Id': getDeviceId(),
    // },
  })

  return result
}

export async function updateRoleAdminApi(
  data: AdminRoleUpdatePayload,
): Promise<SuccessResponse<any> | undefined> {
  const result = await Http.put<SuccessResponse<any>>(rolesRouteApi.getRole(data.id!), data, {
    // headers: {
    //   'Device-Id': getDeviceId(),
    // },
  })

  return result
}
export async function addNewPermissionsToRoleApi(
  id: string,
  data: PermissionRequest[],
): Promise<SuccessResponse<any> | undefined> {
  const result = await Http.post<SuccessResponse<any>>(
    rolesRouteApi.addNewPolicies(id),
    { permissions: data },
    {
      // headers: {
      //   'Device-Id': getDeviceId(),
      // },
    },
  )

  return result
}
export async function deleteRoleAdminApi(id: string): Promise<SuccessResponse<any> | undefined> {
  const result = await Http.delete<SuccessResponse<any>>(rolesRouteApi.getRole(id))

  return result
}
export async function deleteOnePermissionAdminApi(
  payload: AdminPolicyPayload,
): Promise<any | undefined> {
  const result = await Http.delete<any>(rolesRouteApi.policy, {
    data: payload,
  })

  return result
}

export async function fetchRolesApi(
  _: number,
): Promise<SuccessResponse<PaginationWithoutMetaDataV1Response<RoleResponse>> | undefined> {
  const result = await Http.get<SuccessResponse<PaginationWithoutMetaDataV1Response<RoleResponse>>>(
    rolesRouteApi.role,
  )
  return result
}
export async function fetchRoleByIdApi(
  id: string,
): Promise<SuccessResponse<RoleResponse> | undefined> {
  const result = await Http.get<SuccessResponse<RoleResponse> | undefined>(
    rolesRouteApi.getRole(id),
  )
  return result
}
