import type { RouteRecordRaw } from 'vue-router'
import UserDataDetailManagementView from '../views/UserDataDetailManagementView.vue'
import UsersManagementWrapper from '../wrappers/UsersManagementWrapper.vue'
import { usersManagementAppRoutes } from './users-management-app.routes'

export const usersManagementRecordRoutes: RouteRecordRaw[] = [
  {
    path: usersManagementAppRoutes.USERS_MANAGEMENT.path,
    name: usersManagementAppRoutes.USERS_MANAGEMENT.name,
    component: UsersManagementWrapper,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: usersManagementAppRoutes.USERS_MANAGEMENT_USER.path,
    name: usersManagementAppRoutes.USERS_MANAGEMENT_USER.name,
    component: UserDataDetailManagementView,
    meta: { requiresAuth: true, requiresScope: true },
  },
]
