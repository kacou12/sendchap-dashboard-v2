import { useScopeStore } from '@/shared/composables/useScope'
import { DEFAULT_CONTINENT, isValidContinent } from '@/core/config/continents.config'
import { ROUTE_AVAILABILITY } from '@/core/router/routes.config'
import { getAccessToken } from '@/features/auth/services/auth-util'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import type { Continent } from '@/shared/types/continent.types'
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
    const continent = (to.params.scope as Continent) ?? DEFAULT_CONTINENT

    // Éviter la boucle : ne pas rediriger si on vient déjà du dashboard
    if (from.name !== AppRoute.DASHBOARD.name) {
      return {
        name: AppRoute.DASHBOARD.name,
        params: { scope: continent },
      }
    }
    return true
  }

  // === 2. Vérifier l'authentification ===
  if (to.meta.requiresAuth && !hasToken) {
    return AppRoute.LOGIN.name
  }

  // === 3. Vérifier les permissions ===
  if (hasToken && to.meta.requiresAuth) {
    const canDo = hasAuthority(to.name!.toString())

    if (!canDo && to.name !== AppRoute.PROFIL_ADMIN.name) {
      // Éviter la boucle : ne pas rediriger si on vient déjà de PROFIL_ADMIN
      if (from.name === AppRoute.PROFIL_ADMIN.name) {
        return false // Bloque la navigation
      }
      return AppRoute.PROFIL_ADMIN.name
    }
  }

  // === 4. Vérifier le scope (continent) ===
  if (to.meta.requiresScope) {
    const scope = to.params.scope as string

    // Vérifier si le continent est valide
    if (!isValidContinent(scope) || !hasRemittanceRouteAuthority(to)) {
      console.warn(`Invalid continent scope: ${scope}`)
      setScope(DEFAULT_CONTINENT)

      // Éviter la boucle : vérifier si on a déjà le bon scope
      if (to.params.scope === DEFAULT_CONTINENT) {
        return true
      }

      return {
        name: to.name!,
        params: { ...to.params, scope: DEFAULT_CONTINENT },
        query: to.query,
      }
    }

    // Vérifier si la route est disponible pour ce continent
    const routeName = to.name!.toString()
    const availableFor = ROUTE_AVAILABILITY[routeName]

    if (availableFor) {
      const continent = scope as Continent

      if (!availableFor.includes(continent)) {
        console.warn(`Route ${routeName} not available for continent: ${continent}`)
        setScope(continent)

        // Éviter la boucle : ne pas rediriger si on est déjà sur le dashboard
        if (to.name === AppRoute.DASHBOARD.name) {
          return false // Bloque la navigation
        }

        // Éviter la boucle : ne pas rediriger si on vient du dashboard avec le même scope
        if (from.name === AppRoute.DASHBOARD.name && from.params.scope === continent) {
          return false
        }

        return {
          name: AppRoute.DASHBOARD.name,
          params: { scope: continent },
        }
      }
    }
  }

  if (to.params.scope != null) {
    setScope(to.params.scope as Continent)
  }

  return true
}
