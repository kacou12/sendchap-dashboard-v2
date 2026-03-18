<template>
  <!-- Utilisateur sans permission : affiche uniquement son propre pays -->
  <div class="w-full" v-if="!canShowAllCountries">
    <Select v-model="countryModel">
      <SelectTrigger
        class="space-x-1 w-full"
        :class="[`border-input`, open ? 'ring-4 ring-primary-70 transition-all duration-300' : '']"
      >
        <slot name="icon"></slot>
        <SelectValue placeholder="Selection du pays" class="text-[#525866]"> </SelectValue>
      </SelectTrigger>
      <SelectContent align="start">
        <SelectGroup>
          <SelectItem v-for="element in [user!.country]" :key="element?.id" :value="element!.id">
            <div class="py-1 flex items-center gap-2">
              <div class="flex items-center justify-center">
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

  <!-- Utilisateur avec permission : affiche tous les pays groupés par région -->
  <div class="w-full" v-else-if="canShowAllCountries && isFetched">
    <Select v-model="countryModel">
      <SelectTrigger
        class="space-x-1 w-full"
        :class="[`border-input`, open ? 'ring-4 ring-primary-70 transition-all duration-300' : '']"
      >
        <slot name="icon"></slot>
        <SelectValue placeholder="Selection du pays" class="text-[#525866]"> </SelectValue>
      </SelectTrigger>
      <SelectContent align="start">
        <SelectGroup>
          <SelectItem v-for="element in displayCountries" :key="element.id" :value="element.id">
            <div class="py-1 flex items-center gap-2">
              <div class="flex items-center justify-center">
                <!-- Régions groupées (Europe, Canada) : emoji drapeau -->
                <template v-if="element.isRegionGroup">
                  <span class="text-lg">{{ element.flag }}</span>
                </template>
                <!-- Pays individuels (UEMOA, CEMAC) : drapeau via URL -->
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
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useScopeStore } from '../composables/useScope'
import { useCountryFiltersQuery } from '@/features/countries/composables/useCountryQueries'
import { getCountryRegion } from '@/core/config/region/regions.config'
import type { Region, CountryWithRegion } from '../../core/config/region/region.types'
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
const { data: countriesData, isFetched } = useCountryFiltersQuery(canShowAllCountries.value)
const { user } = storeToRefs(useAuthStore())

const router = useRouter()

type DisplayEntry = CountryWithRegion & { isRegionGroup?: boolean }

/**
 * Régions affichées comme une entrée groupée unique
 */
const GROUP_REGIONS: Region[] = ['europe', 'canada']

/**
 * Entrées pré-construites pour les régions groupées
 */
const GROUP_META: Record<string, DisplayEntry> = {
  europe: {
    id: 'europe-group',
    x_id: 'europe',
    name: 'Europe',
    code: 'EU',
    iso_code: 'EU',
    phonenumber_length: 0,
    flag: '🇪🇺',
    remittance_enabled: true,
    region: 'europe',
    isRegionGroup: true,
  },
  canada: {
    id: 'canada-group',
    x_id: 'canada',
    name: 'Canada',
    code: 'CA',
    iso_code: 'CA',
    phonenumber_length: 0,
    flag: '🇨🇦',
    remittance_enabled: true,
    region: 'canada',
    isRegionGroup: true,
  },
}

/**
 * Enrichir les pays avec leur région monétaire
 */
const enrichedCountries = computed((): CountryWithRegion[] => {
  if (!countriesData.value?.items) return []

  return countriesData.value.items.map((country) => ({
    ...country,
    region: getCountryRegion(country),
  })) as CountryWithRegion[]
})

/**
 * Liste d'affichage :
 * - Pays UEMOA et CEMAC : listés individuellement
 * - Europe et Canada : une seule entrée groupée chacun
 */
const displayCountries = computed((): DisplayEntry[] => {
  const countries = enrichedCountries.value
  const result: DisplayEntry[] = []

  // Ajouter les régions groupées en premier (Europe, Canada) si des pays existent
  for (const region of GROUP_REGIONS) {
    if (countries.some((c) => c.region === region)) {
      result.push(GROUP_META[region]!)
    }
  }

  // Ajouter les pays individuels (UEMOA + CEMAC)
  const individualCountries: DisplayEntry[] = countries
    .filter((c) => !GROUP_REGIONS.includes(c.region))
    .map((c) => ({ ...c, isRegionGroup: false }))

  result.push(...individualCountries)

  return result
})

const countryModel = defineModel('currentCountry', {
  set(value: string) {
    // Sélection d'une région groupée (Europe, Canada)
    const groupMatch = GROUP_REGIONS.find((r) => value === `${r}-group`)
    if (groupMatch) {
      const firstCountry = enrichedCountries.value.find((c) => c.region === groupMatch)
      if (firstCountry) {
        setCurrentCountry(firstCountry as any)
        setScope(groupMatch)
        router.push({
          name: AppRoute.OVERVIEW_UEMOA.name,
          params: { scope: groupMatch },
        })
      }
      return
    }

    // Sélection d'un pays individuel (UEMOA ou CEMAC)
    const country = enrichedCountries.value.find((c) => c.id === value)
    if (country) {
      setCurrentCountry(country as any)
      setScope(country.region)
      router.push({
        name: AppRoute.OVERVIEW_UEMOA.name,
        params: { scope: country.region },
      })
    }
  },
  get(): string {
    if (!currentCountry.value) {
      return displayCountries.value[0]?.id ?? ''
    }

    const region = getCountryRegion(currentCountry.value)

    // Région groupée → retourner l'ID du groupe
    if (GROUP_REGIONS.includes(region)) {
      return `${region}-group`
    }

    // Pays individuel → retourner l'ID du pays
    // Si le scope ne correspond plus à la région du pays, on essaie de trouver un pays du scope actuel
    if (scope.value !== region && !GROUP_REGIONS.includes(scope.value)) {
      const fallback = displayCountries.value.find(
        (c) => !c.isRegionGroup && (c as CountryWithRegion).region === scope.value,
      )
      return fallback?.id ?? currentCountry.value.id
    }

    return currentCountry.value.id
  },
})
</script>
