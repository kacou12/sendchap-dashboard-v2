import type { RouteRecordRaw } from 'vue-router'
import { walletUemoaAppRoutes } from './wallet-uemoa-app.routes'

export const walletUemoaRecordRoutes: RouteRecordRaw[] = [
  {
    path: walletUemoaAppRoutes.WALLET_UEMOA.path,
    name: walletUemoaAppRoutes.WALLET_UEMOA.name,
    component: () => import('../views/WalletUemoaView.vue'),
    meta: { requiresAuth: true, requiresScope: true },
  },
]
