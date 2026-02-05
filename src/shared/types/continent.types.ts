/**
 * Types de continents disponibles
 */
export type Continent = 'afrique' | 'europe' | 'amerique' | 'asie' | 'oceanie'

/**
 * Type pour le scope (qui est maintenant le continent)
 */
export type Scope = Continent

/**
 * Interface pour un pays avec continent
 */
export interface CountryWithContinent {
  id: string
  x_id: string
  name: string
  code: string
  iso_code: string
  phonenumber_length: number
  flag?: string
  remittance_enabled: boolean
  continent: Continent
  [k: string]: any
}

/**
 * Configuration d'un continent
 */
export interface ContinentConfig {
  value: Continent
  label: string
  emoji: string
  enabled: boolean
  countries: string[] // Codes pays appartenant à ce continent
}

/**
 * Contexte de scope avec continent
 */
export interface ScopeContext {
  scope: Scope
  continent: Continent
  isEurope: boolean
  isAfrique: boolean
  isAmerique: boolean
  isAsie: boolean
  isOceanie: boolean
}

/**
 * Données avec scope continent
 */
export interface ScopedData<T> {
  scope: Scope
  continent: Continent
  data: T
  timestamp?: string
}

/**
 * Paramètres API avec continent
 */
export interface ScopedApiParams {
  continent: Continent
  [key: string]: any
}
