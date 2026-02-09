import type { RouteDetail } from '@/core/constants/app-route'
import { AuthRouteApi } from '../services/auth-constants'
export const authAppRoutes = {
  LOGIN: {
    name: 'login',
    path: '/login',
    v1_object: AuthRouteApi.login,
  },
  LOST_PASSWORD: {
    name: 'lost-password',
    path: '/lost-password',
    v1_object: null,
  },
  VERIFY_EMAIL: {
    name: 'verify-email',
    path: '/verify-email',
    v1_object: null,
  },
  UPDATE_PASSWORD: {
    name: 'update-password',
    path: '/update-password',
    v1_object: null,
  },
  SUCCESS_UPDATE_PASSWORD: {
    name: 'success-update-password',
    path: '/success-update-password',
    v1_object: '',
  },
  ABOUT: {
    name: 'about',
    path: '/about',
    v1_object: '',
  },
  REGION_SELECTION: {
    name: 'region-selection',
    path: '/region-selection',
    v1_object: null,
  },
} as const satisfies Record<string, RouteDetail>
