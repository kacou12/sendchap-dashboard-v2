import type { RouteRecordRaw } from 'vue-router'
import AdministrationAddRoleView from '../../roles/views/AdministrationAddRoleView.vue'
import AdministrationRolesView from '../../roles/views/AdministrationRolesView.vue'
import AdministrationUpdateRoleView from '../../roles/views/AdministrationUpdateRoleView.vue'
import AdministrationUserView from '../views/AdministrationUserView.vue'
import AdministrationView from '../views/AdministrationView.vue'
import ProfilAdministrationView from '../views/ProfilAdministrationView.vue'
import { adminsAppRoutes } from './admins-app.routes'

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
