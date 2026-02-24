import type {
  GetUserByIdResponseWeb,
  PostCreateAdminRequestWeb,
  PostSearchUserResponseItems,
} from '@/shared/types/user.types'

import { z } from 'zod'
import type { adminRoleSchema, adminsSchema } from './admins-schema'
import type { Permission } from '@/core/constants/permission-constants'
import type { GetRoleDetail } from '@/shared/types/role.types'

export type AdminForm = z.infer<typeof adminsSchema>
export type AdminRoleForm = z.infer<typeof adminRoleSchema>

// PostCreateAdminRequestWeb
export type AdminRequest = PostCreateAdminRequestWeb & {}

export type PermissionRequest = Permission & {
  /**
   * Permission value 1
   */
  v1: string
  /**
   * Permission value 2
   */
  v2: string
}

// AdminUserResponseWeb
export type AdminResponse = PostSearchUserResponseItems & {}

export type FullAdminResponse = GetUserByIdResponseWeb & {}

export type AdminUpdatePayload = {
  // id?: string

  active?: boolean
  avatar?: string
  birthdate?: string
  email?: string
  firstname?: string
  lastname?: string
  phone?: string
  role_id?: string
}

export type PermissionResponse = {
  v1: string
  v2: string
}
export type PermissionDefaultResponse = {
  v1_object: string
  v2_action: string
  subject: string
}

// v1: permission.object,
// v2: permission.action

export type RoleResponse = GetRoleDetail & {
  // id: string
  // name: string
  // description: string
  // permissions?: PermissionResponse[]
  /**
   * Role name
   */
  name: string
  /**
   * Role description
   */
  description: string
  /**
   * Created at
   */
  created_at: string
  /**
   * Role id
   */
  id: string
}
export type AdminRoleRequest = AdminRoleForm & {
  description: string
  permissions: PermissionRequest[]
}
export type AdminRoleUpdatePayload = {
  id?: string
  name?: string
  description?: string
  permissions?: PermissionRequest[]
}
