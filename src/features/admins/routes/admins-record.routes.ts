// features/auth/routes.ts

import type { RouteRecordRaw } from 'vue-router'
import { adminsAppRoutes } from './admins-app.routes'
import AdministrationView from '../views/AdministrationView.vue'
import AdministrationUserView from '../views/AdministrationUserView.vue'
import ProfilAdministrationView from '../views/ProfilAdministrationView.vue'
import AdministrationRolesView from '../views/AdministrationRolesView.vue'
import AdministrationAddRoleView from '../views/AdministrationAddRoleView.vue'
import AdministrationUpdateRoleView from '../views/AdministrationUpdateRoleView.vue'

export const adminsRecordRoutes: RouteRecordRaw[] = [
  {
    path: adminsAppRoutes.ADMINISTRATION.path,
    name: adminsAppRoutes.ADMINISTRATION.name,
    component: AdministrationView,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: adminsAppRoutes.ADMINISTRATION_USER.path,
    name: adminsAppRoutes.ADMINISTRATION_USER.name,
    component: AdministrationUserView,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: adminsAppRoutes.PROFIL_ADMIN.path,
    name: adminsAppRoutes.PROFIL_ADMIN.name,
    component: ProfilAdministrationView,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: adminsAppRoutes.ADMIN_ROLES_MANAGEMENT.path,
    name: adminsAppRoutes.ADMIN_ROLES_MANAGEMENT.name,
    component: AdministrationRolesView,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: adminsAppRoutes.ADMIN_ADD_ROLE.path,
    name: adminsAppRoutes.ADMIN_ADD_ROLE.name,
    component: AdministrationAddRoleView,
    meta: { requiresAuth: true, requiresScope: true },
  },
  {
    path: adminsAppRoutes.ADMIN_UPDATE_ROLE.path,
    name: adminsAppRoutes.ADMIN_UPDATE_ROLE.name,
    component: AdministrationUpdateRoleView,
    meta: { requiresAuth: true, requiresScope: true },
  },
]
