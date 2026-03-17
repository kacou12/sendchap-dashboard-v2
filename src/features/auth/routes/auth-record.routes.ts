// features/auth/routes.ts
import type { RouteRecordRaw } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import ForgetPasswordView from '../views/ForgetPasswordView.vue'
import VerifyEmailView from '../views/ForgetPassword/VerifyEmailView.vue'
import DefinePasswordView from '../views/ForgetPassword/DefinePasswordView.vue'
import SuccessResetPasswordView from '../views/ForgetPassword/SuccessResetPasswordView.vue'
// import RegionSelectionView from '../views/RegionSelectionView.vue'
import { authAppRoutes } from './auth-app.routes'
import RegionsLayout from '@/shared/layouts/RegionsLayout.vue'
import CountriesView from '@/features/countries/views/CountriesView.vue'

export const authRecordRoutes: RouteRecordRaw[] = [
  {
    path: authAppRoutes.LOGIN.path,
    name: authAppRoutes.LOGIN.name,
    component: LoginView,
    meta: { requiresAuth: false },
  },
  {
    path: authAppRoutes.LOST_PASSWORD.path,
    name: authAppRoutes.LOST_PASSWORD.name,
    component: ForgetPasswordView,
    meta: { requiresAuth: false },
  },
  {
    path: authAppRoutes.VERIFY_EMAIL.path,
    name: authAppRoutes.VERIFY_EMAIL.name,
    component: VerifyEmailView,
    meta: { requiresAuth: false },
  },
  {
    path: authAppRoutes.UPDATE_PASSWORD.path,
    name: authAppRoutes.UPDATE_PASSWORD.name,
    component: DefinePasswordView,
    meta: { requiresAuth: false },
  },
  {
    path: authAppRoutes.SUCCESS_UPDATE_PASSWORD.path,
    name: authAppRoutes.SUCCESS_UPDATE_PASSWORD.name,
    component: SuccessResetPasswordView,
    meta: { requiresAuth: false },
  },
  {
    path: authAppRoutes.REGION_SELECTION.path,
    component: RegionsLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: authAppRoutes.REGION_SELECTION.name,
        // component: RegionSelectionView,
        component: CountriesView,
        meta: { requiresAuth: true },
      },
    ],
  },
]
