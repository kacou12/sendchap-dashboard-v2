// features/auth/routes.ts

import type { RouteRecordRaw } from 'vue-router'

import AdministrationRolesView from '../../roles/views/AdministrationRolesView.vue'
import AdministrationAddRoleView from '../../roles/views/AdministrationAddRoleView.vue'
import AdministrationUpdateRoleView from '../../roles/views/AdministrationUpdateRoleView.vue'
import { rolesAppRoutes } from './roles-app.routes'

export const rolesRecordRoutes: RouteRecordRaw[] = [
  {
    path: rolesAppRoutes.ADMIN_ROLES_MANAGEMENT.path,
    name: rolesAppRoutes.ADMIN_ROLES_MANAGEMENT.name,
    component: AdministrationRolesView,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: rolesAppRoutes.ADMIN_ADD_ROLE.path,
    name: rolesAppRoutes.ADMIN_ADD_ROLE.name,
    component: AdministrationAddRoleView,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: rolesAppRoutes.ADMIN_UPDATE_ROLE.path,
    name: rolesAppRoutes.ADMIN_UPDATE_ROLE.name,
    component: AdministrationUpdateRoleView,
    meta: { requiresAuth: true, requiresScope: true },
  },
]
