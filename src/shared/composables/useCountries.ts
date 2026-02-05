import { ref, computed } from 'vue'
import type { Continent, CountryWithContinent } from '../types/continent.types'
import { getCountryContinent } from '@/core/config/continents.config'
// import type { Continent, CountryWithContinent } from '@/types/continent.types'
// import { getCountryContinent } from '@/config/continents.config'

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
      continent: getCountryContinent(country),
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
   * Pays groupés par continent
   */
  const countriesByContinent = computed(() => {
    const grouped: Record<Continent, CountryWithContinent[]> = {
      afrique: [],
      europe: [],
      amerique: [],
      asie: [],
      oceanie: [],
    }

    countries.value.forEach((country) => {
      if (country.continent) {
        grouped[country.continent].push(country)
      }
    })

    return grouped
  })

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

  /**
   * Compter le nombre de pays par continent
   */
  const countCountriesByContinent = computed(() => {
    const counts: Record<Continent, number> = {
      afrique: 0,
      europe: 0,
      amerique: 0,
      asie: 0,
      oceanie: 0,
    }

    countries.value.forEach((country) => {
      if (country.continent) {
        counts[country.continent]++
      }
    })

    return counts
  })

  return {
    countries,
    loading,
    error,
    fetchCountries,
    countriesByContinent,
    availableContinents,
    getCountriesByContinent,
    getCountryByCode,
    getCountryByName,
    hasContinentCountries,
    countCountriesByContinent,
    enrichCountryWithContinent,
    enrichCountriesWithContinent,
  }
}
