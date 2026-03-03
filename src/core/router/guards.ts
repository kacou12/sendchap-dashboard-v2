import { useScopeStore } from '@/shared/composables/useScope'
import { isValidRegion } from '@/core/config/region/regions.config'
import { ROUTE_AVAILABILITY } from '@/core/router/routes.config'
import { getAccessToken } from '@/features/auth/services/auth-util'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import type { Region } from '@/core/config/region/region.types'
import type {
  _Awaitable,
  NavigationGuardReturn,
  RouteLocationNormalized,
  RouteLocationNormalizedLoaded,
} from 'vue-router'
import { AppRoute } from '../constants/app-route'

export function requiresAuth(
  to: RouteLocationNormalized,
  from: RouteLocationNormalizedLoaded,
): _Awaitable<NavigationGuardReturn> {
  const { hasAuthority } = useAuthStore()
  const { hasRemittanceRouteAuthority, setScope } = useScopeStore()

  const hasToken = !!getAccessToken()
  const PUBLIC_ROUTES: string[] = [AppRoute.LOGIN.name, AppRoute.VERIFY_EMAIL.name]

  // === 1. Gérer les routes publiques avec token ===
  if (hasToken && PUBLIC_ROUTES.includes(to.name!.toString())) {
    if (from.name !== AppRoute.REGION_SELECTION.name) {
      return { name: AppRoute.REGION_SELECTION.name }
    }
    return true
  }

  // === 2. Vérifier l'authentification ===
  if (to.meta.requiresAuth && !hasToken) {
    return AppRoute.LOGIN.name
  }

  // === 3. Laisser passer la page region-selection (authentifié) ===
  if (to.name === AppRoute.REGION_SELECTION.name) {
    return true
  }

  // === 4. Vérifier les permissions ===
  if (hasToken && to.meta.requiresAuth) {
    const canDo = hasAuthority(to.name!.toString())

    if (!canDo && to.name !== AppRoute.PROFIL_ADMIN.name) {
      if (from.name === AppRoute.PROFIL_ADMIN.name) {
        return false
      }
      return { name: AppRoute.REGION_SELECTION.name }
    }
  }

  // === 5. Vérifier le scope (région monétaire) ===
  if (to.meta.requiresScope) {
    const scope = to.params.scope as string

    // Vérifier si la région est valide
    if (!isValidRegion(scope)) {
      console.warn(`Invalid region scope: ${scope}`)
      return { name: AppRoute.REGION_SELECTION.name }
    }

    // Vérifier l'autorité remittance pour les scopes europe/canada
    const needsRemittanceCheck = ['europe', 'canada'].includes(scope)
    if (needsRemittanceCheck && !hasRemittanceRouteAuthority(to)) {
      console.warn(`No remittance authority for scope: ${scope}`)
      return { name: AppRoute.REGION_SELECTION.name }
    }

    // Vérifier si la route est disponible pour cette région
    const routeName = to.name!.toString()
    const availableFor = ROUTE_AVAILABILITY[routeName]

    if (availableFor) {
      const region = scope as Region

      if (!availableFor.includes(region)) {
        console.warn(`Route ${routeName} not available for region: ${region}`)
        return { name: AppRoute.REGION_SELECTION.name }
      }
    }
  }

  if (to.params.scope != null) {
    setScope(to.params.scope as Region)
  }

  return true
}
