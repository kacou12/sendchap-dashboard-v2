import { toRaw } from 'vue'

import type { AdminPolicyPayload } from '@/features/auth/services/auth-type'
import {
  addNewPermissionsToRoleApi,
  createRoleAdminApi,
  deleteOnePermissionAdminApi,
  deleteRoleAdminApi,
  fetchRoleByIdApi,
  fetchRolesApi,
  updateRoleAdminApi,
} from './roles-api'
import type {
  AdminRoleRequest,
  AdminRoleUpdatePayload,
  PermissionRequest,
  RoleResponse,
} from './roles-type'

export async function createRoleAdmin(data: AdminRoleRequest): Promise<any | undefined> {
  try {
    const res = await createRoleAdminApi(data)

    return res
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}

export async function fetchRoles(
  page: number = 1,
): Promise<PaginationWithoutMetaDataV1Response<RoleResponse> | undefined> {
  try {
    const res = await fetchRolesApi(page)

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
export async function fetchRoleById(id: string): Promise<RoleResponse | undefined> {
  try {
    const res = await fetchRoleByIdApi(id)

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
export async function updateRoleAdmin(
  data: AdminRoleUpdatePayload,
): Promise<SuccessResponse<any> | undefined> {
  try {
    const res = await updateRoleAdminApi(data)

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
export async function addNewPermissionsToRole(
  id: string,
  data: PermissionRequest[],
): Promise<SuccessResponse<any> | undefined> {
  try {
    console.log(toRaw(data))
    const res = await addNewPermissionsToRoleApi(id, data)

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
export async function deleteRoleAdmin(id: string): Promise<SuccessResponse<any> | undefined> {
  try {
    const res = await deleteRoleAdminApi(id)

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
export async function deleteOnePermissionAdmin(
  payload: AdminPolicyPayload,
): Promise<any | undefined> {
  try {
    const res = await deleteOnePermissionAdminApi(payload)

    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
