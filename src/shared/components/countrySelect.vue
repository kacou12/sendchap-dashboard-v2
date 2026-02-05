<template>
  <!-- v-model:open="open" -->
  <div class="w-full" v-if="!canShowAllCountries">
    <Select v-model="countryModel">
      <SelectTrigger
        class="space-x-1 w-full"
        :class="[
          `border-input`,
          open ? 'ring-4 ring-primary-70 transition-all duration-300' : '',
          '',
        ]"
      >
        <slot name="icon"></slot>
        <SelectValue placeholder="Selection du pays" class="text-[#525866]"> </SelectValue>
      </SelectTrigger>
      <SelectContent align="start">
        <SelectGroup>
          <SelectItem v-for="element in [user!.country]" :key="element?.id" :value="element!.id">
            <div class="py-1 flex items-center gap-2">
              <div class="flex items-center justify-center">
                <!-- <country-flag class="w-fit h-fit" :country=''
                            size='small'></country-flag> -->
                <img
                  :src="`https://flagcdn.com/16x12/${element?.iso_code.toLowerCase()}.png`"
                  alt=""
                />
              </div>

              <span class="text-sm font-medium"> {{ element?.name }} </span>
            </div>
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  </div>

  <div class="w-full" v-else-if="canShowAllCountries && isFetched">
    <Select v-model="countryModel">
      <SelectTrigger
        class="space-x-1 w-full"
        :class="[
          `border-input`,
          open ? 'ring-4 ring-primary-70 transition-all duration-300' : '',
          '',
        ]"
      >
        <slot name="icon"></slot>
        <SelectValue placeholder="Selection du pays" class="text-[#525866]"> </SelectValue>
      </SelectTrigger>
      <SelectContent align="start">
        <SelectGroup>
          <SelectItem v-for="element in displayCountries" :key="element.id" :value="element.id">
            <div class="py-1 flex items-center gap-2">
              <div class="flex items-center justify-center">
                <!-- Pour l'Europe, afficher l'emoji du drapeau -->
                <template v-if="element.isEuropeGroup">
                  <span class="text-lg">{{ element.flag }}</span>
                </template>
                <!-- Pour les autres pays, afficher le drapeau via URL -->
                <template v-else>
                  <img
                    :src="`https://flagcdn.com/16x12/${element.iso_code.toLowerCase()}.png`"
                    alt=""
                  />
                </template>
              </div>

              <span class="text-sm font-medium"> {{ element.name }} </span>
            </div>
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  </div>
</template>
<script setup lang="ts">
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { CountriesRouteApi } from '@/features/countries/services/countries-constants'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'

import { storeToRefs } from 'pinia'
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useScopeStore } from '../composables/useScope'
import { useCountryFiltersQuery } from '@/features/countries/composables/useCountryQueries'
import { getCountryContinent } from '@/core/config/continents.config'
import type { Continent, CountryWithContinent } from '../types/continent.types'
import { AppRoute } from '@/core/constants/app-route'
const open = ref(false)

const canShowAllCountries = computed(() => {
  return hasActionPermission({
    v1_object: CountriesRouteApi.default,
    v2_action: 'GET',
  })
})

const { hasActionPermission } = useAuthStore()
const { currentCountry } = storeToRefs(useCountryStore())
const { setScope } = useScopeStore()
const { scope } = storeToRefs(useScopeStore())
const { setCurrentCountry } = useCountryStore()
const { country_iso_code } = storeToRefs(useCountryStore())
const { data: countriesData, isFetched } = useCountryFiltersQuery(canShowAllCountries.value)
const { user } = storeToRefs(useAuthStore())

const router = useRouter()

// watch(
//   scope,
//   (n, o) => {
//     if (n === 'europe' && country_iso_code.value != 'EU') {
//         setCurrentCountry(enrichedCountries.value.find((c) => c.iso_code === 'EU') as any)
//     }
//   },
//   { immediate: true },
// )

/**
 * Enrichir les pays avec leur continent
 */
const enrichedCountries = computed(() => {
  if (!countriesData.value?.items) return []

  return countriesData.value.items.map((country) => ({
    ...country,
    continent: getCountryContinent(country),
  })) as CountryWithContinent[]
})

/**
 * Grouper les pays : Europe = 1 seule entrée, autres pays = individuels
 */
const displayCountries = computed(() => {
  const countries = enrichedCountries.value

  // Séparer les pays européens des autres
  const europeanCountries = countries.filter((c) => c.continent === 'europe')
  const nonEuropeanCountries = countries.filter((c) => c.continent !== 'europe')

  // Créer une entrée "Europe" si on a des pays européens
  const result: Array<CountryWithContinent & { isEuropeGroup?: boolean }> = []

  if (europeanCountries.length > 0) {
    // Créer une entrée groupée "Europe"
    result.push({
      id: 'europe-group',
      x_id: 'europe',
      name: 'Europe',
      code: 'EU',
      iso_code: 'EU',
      phonenumber_length: 0,
      flag: '🇪🇺',
      remittance_enabled: true,
      continent: 'europe' as Continent,
      isEuropeGroup: true,
    })
  }

  // Ajouter les autres pays individuellement
  result.push(...nonEuropeanCountries)

  return result
})

const countryModel = defineModel('currentCountry', {
  set(value: string) {
    // Si c'est le groupe Europe, prendre le premier pays européen
    if (value === 'europe-group') {
      const europeanCountries = enrichedCountries.value.filter((c) => c.continent === 'europe')
      if (europeanCountries.length > 0) {
        setCurrentCountry(europeanCountries[0] as any)
        setScope('europe')
        router.push({
          name: AppRoute.DASHBOARD.name,
          params: { scope: 'europe' },
        })
      }
    } else {
      // Pays individuel normal
      enrichedCountries.value.find((element) => {
        if (element.id == value) {
          setCurrentCountry(element as any)
          setScope('afrique')
          router.push({
            name: AppRoute.DASHBOARD.name,
            params: { scope: 'afrique' },
          })
        }
      })
    }
  },
  get(): string {
    if (currentCountry.value) {
      const continent = getCountryContinent(currentCountry.value)

      // Vérifier si le scope correspond au continent du pays
      if (scope.value === continent) {
        // Scope et continent correspondent
        if (continent === 'europe') {
          return 'europe-group'
        }
        return currentCountry.value.id
      } else {
        // Scope et continent ne correspondent pas : priorité au scope
        if (scope.value === 'europe') {
          return 'europe-group'
        } else if (scope.value === 'afrique') {
          // Chercher la CI (Côte d'Ivoire) dans les pays africains
          const ciCountry = displayCountries.value.find(
            (country) => country.iso_code === 'CI' && !country.isEuropeGroup,
          )
          return ciCountry?.id ?? currentCountry.value.id
        }
        // Pour les autres scopes, retourner le pays actuel
        return currentCountry.value.id
      }
    }
    return displayCountries.value[0]?.id ?? ''
  },
})
</script>
