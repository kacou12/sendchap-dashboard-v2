import { DEFAULT_CONTINENT } from '@/core/router/routes.config'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
// import type { Scope } from '@/types/continent.types'
import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import type { RouteLocationNormalized } from 'vue-router'
import type { Scope } from '../types/continent.types'

/**
 * Composable pour gérer le scope de navigation par continent
 */
export const useScopeStore = defineStore(
  'scope',
  () => {
    const scope = ref<Scope>(DEFAULT_CONTINENT)

    const authStore = useAuthStore()
    const { hasAmericaAuthority, hasEuropeAuthority } = storeToRefs(authStore)

    const setScope = (newScope: Scope) => {
      scope.value = newScope
    }

    const isEurope = computed(() => scope.value === 'europe')
    const isAfrique = computed(() => scope.value === 'afrique')
    const isAmerique = computed(() => scope.value === 'amerique')
    const isAsie = computed(() => scope.value === 'asie')
    const isOceanie = computed(() => scope.value === 'oceanie')

    const hasRemittance = computed(() => hasAmericaAuthority.value || hasEuropeAuthority.value)

    const hasRemittanceRouteAuthority = (to: RouteLocationNormalized): boolean => {
      if (hasRemittance.value && ['europe', 'amerique'].includes(to.params.scope as string)) {
        return true
      }
      return false
    }

    return {
      scope,
      setScope,
      isEurope,
      isAfrique,
      isAmerique,
      isAsie,
      isOceanie,
      hasRemittance,
      hasRemittanceRouteAuthority,
    }
  },
  {
    persist: {
      storage: localStorage,
    },
  },
)
