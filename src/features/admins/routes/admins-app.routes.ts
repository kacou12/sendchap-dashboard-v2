import type { RouteDetail } from '@/core/constants/app-route'
import { AdminsRouteApi } from '../services/admins-constants'

// {
//   path: 'users-management',
//   name: AppRoute.USERS_MANAGEMENT.name,
//   component: () =>
//     import('@/components/main/Wrappers/user-management/UserManagementWrapper.vue'),
//   meta: { layout: 'DefaultLayout', requiresAuth: true, requiresScope: true },
// },

// {
//   path: 'users-management/user/:id',
//   name: AppRoute.USERS_MANAGEMENT_USER.name,
//   component: () =>
//     import('@/views/UsersManagement/UsersData/UserDataDetailManagementView.vue'),
//   meta: { layout: 'DefaultLayout', requiresAuth: true, requiresScope: true },
// },

export const adminsAppRoutes = {
  ADMINISTRATION: {
    name: 'administration',
    path: 'administration',
    v1_object: AdminsRouteApi.adminsFilter,
  },
  ADMINISTRATION_USER: {
    name: 'administration-user',
    path: 'administration/user/:id',
    v1_object: AdminsRouteApi.getOneName,
  },
  PROFIL_ADMIN: {
    name: 'profil-admin',
    path: 'profil-admin',
    v1_object: AdminsRouteApi.getOneName,
  },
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
