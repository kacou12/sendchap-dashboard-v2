import { DEFAULT_REGION } from '@/core/router/routes.config'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import type { RouteLocationNormalized } from 'vue-router'
import type { RegionConfig, Scope } from '../../core/config/region/region.types'
import { getRegionConfig } from '@/core/config/region/regions.config'

/**
 * Store de navigation par région monétaire
 */
export const useScopeStore = defineStore(
  'scope',
  () => {
    const scope = ref<Scope>(DEFAULT_REGION)

    const authStore = useAuthStore()
    const { hasAmericaAuthority, hasEuropeAuthority } = storeToRefs(authStore)

    const setScope = (newScope: Scope) => {
      scope.value = newScope
    }

    // Computed par région
    const isUEMOA = computed(() => scope.value === 'uemoa')
    const isCEMAC = computed(() => scope.value === 'cemac')
    /** Zones CFA africaines (UEMOA + CEMAC) */
    const isCFA = computed(() => isUEMOA.value || isCEMAC.value)
    const isEurope = computed(() => scope.value === 'europe')
    const isCanada = computed(() => scope.value === 'canada')

    const hasRemittance = computed(() => hasAmericaAuthority.value || hasEuropeAuthority.value)

    const hasRemittanceRouteAuthority = (to: RouteLocationNormalized): boolean => {
      if (hasRemittance.value && ['europe', 'canada'].includes(to.params.scope as string)) {
        return true
      }
      return false
    }

    const getScopeRegionData = computed<RegionConfig>(() => {
      return getRegionConfig(scope.value)
    })

    return {
      scope,
      setScope,
      isUEMOA,
      isCEMAC,
      isCFA,
      isEurope,
      isCanada,
      getScopeRegionData,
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
