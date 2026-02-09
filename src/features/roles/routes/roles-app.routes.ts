import type { RouteDetail } from '@/core/constants/app-route'
import { AdminsRouteApi } from '@/features/admins/services/admins-constants'
// import { AdminsRouteApi } from '../services/admins-constants'
export const rolesAppRoutes = {
  ADMIN_ROLES_MANAGEMENT: {
    name: 'admin-roles-managment',
    path: 'admin-roles-managment',
    v1_object: AdminsRouteApi.policy,
  },
  ADMIN_ADD_ROLE: {
    name: 'admin-add-role',
    path: 'admin-add-role',
    v1_object: AdminsRouteApi.role,
  },
  ADMIN_UPDATE_ROLE: {
    name: 'admin-update-role',
    path: 'admin-update-role/:id',
    v1_object: AdminsRouteApi.role,
  },
} as const satisfies Record<string, RouteDetail>
