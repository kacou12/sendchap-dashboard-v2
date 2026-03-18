import type { RouteDetail } from '@/core/constants/app-route'

export const giftCardManagementAppRoutes = {
  GIFT_CARD_MANAGEMENT: {
    name: 'gift-card-management',
    path: 'gift-card-management',
    v1_object: null,
  },
} as const satisfies Record<string, RouteDetail>
