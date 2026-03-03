import { getCountryRegion } from '@/core/config/region/regions.config'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import type { Region } from '@/core/config/region/region.types'
import { defineStore, storeToRefs } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { CountryResponse } from '../services/countries-type'

export const useCountryStore = defineStore(
  'country',
  () => {
    const currentCountry = ref<CountryResponse>()
    const { user } = storeToRefs(useAuthStore())

    const country_iso_code = computed(
      () => currentCountry.value?.iso_code as 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF',
    )

    /**
     * Région monétaire du pays actuel (calculée automatiquement)
     */
    const currentRegion = computed<Region | null>(() => {
      if (!currentCountry.value) return null
      return getCountryRegion(currentCountry.value)
    })

    /** @deprecated utiliser currentRegion */
    const currentContinent = currentRegion

    const setCurrentCountry = (country: CountryResponse) => {
      currentCountry.value = country
    }

    watch(
      () => user.value,
      (n, _) => {
        if (n != null && currentCountry.value == null) {
          currentCountry.value = n.country
        }
      },
    )

    return {
      currentCountry,
      setCurrentCountry,
      country_iso_code,
      currentRegion,
      currentContinent,
    }
  },
  {
    persist: {
      storage: localStorage,
    },
  },
)
