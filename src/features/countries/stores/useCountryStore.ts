import { getCountryContinent } from '@/core/config/continents.config'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import type { Continent } from '@/shared/types/continent.types'
import { defineStore, storeToRefs } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { CountryResponse } from '../services/countries-type'

// Store pour le pays courant
export const useCountryStore = defineStore(
  'country',
  () => {
    const currentCountry = ref<CountryResponse>()
    const { user } = storeToRefs(useAuthStore())

    const country_iso_code = computed(
      () => currentCountry.value?.iso_code as 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF',
    )

    /**
     * Continent du pays actuel (calculé automatiquement)
     */
    const currentContinent = computed<Continent | null>(() => {
      if (!currentCountry.value) return null
      return getCountryContinent(currentCountry.value)
    })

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
      currentContinent,
    }
  },
  {
    persist: {
      storage: localStorage,
    },
  },
)
