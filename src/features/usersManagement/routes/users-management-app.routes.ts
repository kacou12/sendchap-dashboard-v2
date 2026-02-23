import type { RouteDetail } from '@/core/constants/app-route'
import { UserRouteApi } from '../services/user-constants'

export const usersManagementAppRoutes = {
  USERS_MANAGEMENT: {
    name: 'users-management',
    path: 'users-management',
    v1_object: UserRouteApi.search,
  },
  USERS_MANAGEMENT_USER: {
    name: 'users-management-user',
    path: 'users-management/user/:id',
    v1_object: UserRouteApi.getOneName,
  },
} as const satisfies Record<string, RouteDetail>
