import type { RouteDetail } from '@/core/constants/app-route'
import { WalletUemoaRouteApi } from '../services/wallet-uemoa-constants'

export const walletUemoaAppRoutes = {
  WALLET_UEMOA: {
    name: 'wallet-uemoa',
    path: 'wallet-uemoa',
    v1_object: WalletUemoaRouteApi.default,
  },
} as const satisfies Record<string, RouteDetail>
