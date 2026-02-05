// import { env } from '@/config/env'
import { Http } from '@/core/config/http'
import { AdminsRouteApi } from './admins-constants'
import type {
  AdminRequest,
  AdminResponse,
  AdminRoleRequest,
  AdminRoleUpdatePayload,
  AdminUpdatePayload,
  FullAdminResponse,
  PermissionRequest,
  RoleResponse,
} from './admins-type'
import type { AdminPolicyPayload } from '@/features/auth/services/auth-type'
import type { DefaultFiltersPayloadV2 } from '@/core/constants/global.type'

// const mock = new MockAdapter(axios.create())

export async function createAdminApi(
  data: AdminRequest,
): Promise<SuccessResponse<AdminResponse> | undefined> {
  const result = await Http.post<SuccessResponse<AdminResponse>>(AdminsRouteApi.default, data, {
    // headers: {
    //   'Device-Id': getDeviceId(),
    // },
  })

  return result
}
export async function createRoleAdminApi(
  data: AdminRoleRequest,
): Promise<SuccessResponse<any> | undefined> {
  const result = await Http.post<SuccessResponse<any>>(AdminsRouteApi.role, data, {
    // headers: {
    //   'Device-Id': getDeviceId(),
    // },
  })

  return result
}

export async function updateRoleAdminApi(
  data: AdminRoleUpdatePayload,
): Promise<SuccessResponse<any> | undefined> {
  const result = await Http.put<SuccessResponse<any>>(AdminsRouteApi.getRole(data.id!), data, {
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
    AdminsRouteApi.addNewPolicies(id),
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
  const result = await Http.delete<SuccessResponse<any>>(AdminsRouteApi.getRole(id))

  return result
}
export async function deleteOnePermissionAdminApi(
  payload: AdminPolicyPayload,
): Promise<any | undefined> {
  const result = await Http.delete<any>(AdminsRouteApi.policy, {
    data: payload,
  })

  return result
}

export async function fetchAdminsApi(
  page: number,
): Promise<SuccessResponse<PaginationResponse<AdminResponse>> | undefined> {
  const result = await Http.get<SuccessResponse<PaginationResponse<AdminResponse>>>('/admins', {
    page,
  })
  return result
}
export async function fetchRolesApi(
  _: number,
): Promise<SuccessResponse<PaginationWithoutMetaDataV1Response<RoleResponse>> | undefined> {
  const result = await Http.get<SuccessResponse<PaginationWithoutMetaDataV1Response<RoleResponse>>>(
    AdminsRouteApi.role,
  )
  return result
}
export async function fetchRoleByIdApi(
  id: string,
): Promise<SuccessResponse<RoleResponse> | undefined> {
  const result = await Http.get<SuccessResponse<RoleResponse> | undefined>(
    AdminsRouteApi.getRole(id),
  )
  return result
}

export async function fetchFiltersAdminsApi({
  payload,
}: {
  payload: DefaultFiltersPayloadV2
}): Promise<SuccessResponse<PaginationWithMetaDataV1Response<AdminResponse>> | undefined> {
  const result = await Http.get<SuccessResponse<PaginationWithMetaDataV1Response<AdminResponse>>>(
    AdminsRouteApi.adminsFilter,
    // '/admin/api/v1/user/admins',
    payload,
  )

  return result
}
export async function fetchAdminByIdApi({
  id,
}: {
  id: string
}): Promise<SuccessResponse<FullAdminResponse> | undefined> {
  // return await Http.get<SuccessResponse<AdminResponse>>(`/admin/api/v1/user/${id}`)
  return await Http.get<SuccessResponse<FullAdminResponse>>(AdminsRouteApi.getOne(id))
}

export async function updateAdminApi({
  id,
  data,
}: {
  id: string
  data: AdminUpdatePayload
}): Promise<SuccessResponse<AdminResponse> | undefined> {
  return await Http.put<SuccessResponse<AdminResponse>>(AdminsRouteApi.getOne(id), data)
}
