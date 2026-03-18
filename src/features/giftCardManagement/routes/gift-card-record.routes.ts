import type { RouteRecordRaw } from 'vue-router'
import GiftCardManagementWrapper from '../wrappers/GiftCardManagementWrapper.vue'
import { giftCardManagementAppRoutes } from './gift-card-app.routes'

export const giftCardManagementRecordRoutes: RouteRecordRaw[] = [
  {
    path: giftCardManagementAppRoutes.GIFT_CARD_MANAGEMENT.path,
    name: giftCardManagementAppRoutes.GIFT_CARD_MANAGEMENT.name,
    component: GiftCardManagementWrapper,
    meta: { requiresAuth: true, requiresScope: true },
  },
]
