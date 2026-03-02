import { ref, computed } from 'vue'
import type { Continent, CountryWithContinent } from '../../core/config/region/region.types'
import { getCountryRegion } from '@/core/config/region/regions.config'
// import type { Continent, CountryWithContinent } from '@/types/continent.types'
// import { getCountryRegion } from '@/config/continents.config'

/**
 * Composable pour gérer les pays avec leur continent
 */
export function useCountries() {
  const countries = ref<CountryWithContinent[]>([])
  const loading = ref(false)
  const error = ref<Error | null>(null)

  /**
   * Enrichir un pays avec son continent
   */
  const enrichCountryWithContinent = (country: any): CountryWithContinent => {
    return {
      ...country,
      continent: getCountryRegion(country),
    }
  }

  /**
   * Enrichir une liste de pays avec leurs continents
   */
  const enrichCountriesWithContinent = (rawCountries: any[]): CountryWithContinent[] => {
    return rawCountries.map(enrichCountryWithContinent)
  }

  /**
   * Récupérer les pays depuis l'API et les enrichir avec leur continent
   */
  const fetchCountries = async () => {
    loading.value = true
    error.value = null

    try {
      // Remplacez par votre endpoint API réel
      const response = await fetch('/api/countries')
      const data = await response.json()

      // Enrichir avec les continents
      const enrichedCountries = enrichCountriesWithContinent(data)
      countries.value = enrichedCountries

      console.log('Countries enriched with continents:', enrichedCountries)

      return enrichedCountries
    } catch (e) {
      error.value = e as Error
      console.error('Error fetching countries:', e)
      return []
    } finally {
      loading.value = false
    }
  }

  /**
   * Liste des continents qui ont des pays
   */
  const availableContinents = computed(() => {
    const continents = new Set<Continent>()
    countries.value.forEach((country) => {
      if (country.continent) {
        continents.add(country.continent)
      }
    })
    return Array.from(continents)
  })

  /**
   * Obtenir les pays d'un continent spécifique
   */
  const getCountriesByContinent = (continent: Continent): CountryWithContinent[] => {
    return countries.value.filter((country) => country.continent === continent)
  }

  /**
   * Obtenir un pays par son code
   */
  const getCountryByCode = (code: string): CountryWithContinent | undefined => {
    return countries.value.find((country) => country.code?.toUpperCase() === code.toUpperCase())
  }

  /**
   * Obtenir un pays par son nom
   */
  const getCountryByName = (name: string): CountryWithContinent | undefined => {
    return countries.value.find((country) => country.name.toLowerCase() === name.toLowerCase())
  }

  /**
   * Vérifier si un continent a des pays
   */
  const hasContinentCountries = (continent: Continent): boolean => {
    return countries.value.some((country) => country.continent === continent)
  }

  return {
    countries,
    loading,
    error,
    fetchCountries,
    availableContinents,
    getCountriesByContinent,
    getCountryByCode,
    getCountryByName,
    hasContinentCountries,
    enrichCountryWithContinent,
    enrichCountriesWithContinent,
  }
}
