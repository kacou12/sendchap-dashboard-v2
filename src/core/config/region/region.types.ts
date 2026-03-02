/**
 * Régions monétaires disponibles (remplace l'ancien modèle par continent)
 * - uemoa : zone XOF (Franc CFA BCEAO)
 * - cemac : zone XAF (Franc CFA BEAC)
 * - europe : zone EUR
 * - canada : zone CAD
 */
export type Region = 'uemoa' | 'cemac' | 'europe' | 'canada'

/**
 * Ancien nom conservé comme alias pour la compatibilité
 */
export type Continent = Region

/**
 * Type pour le scope de navigation
 */
export type Scope = Region

/**
 * Interface pour un pays avec sa région monétaire
 */
export interface CountryWithRegion {
  id: string
  x_id: string
  name: string
  code: string
  iso_code: string
  phonenumber_length: number
  flag?: string
  remittance_enabled: boolean
  region: Region
  [k: string]: any
}

/**
 * Alias backward-compat
 */
export type CountryWithContinent = CountryWithRegion & { continent: Region }

/**
 * Configuration d'une région monétaire
 */
export interface RegionConfig {
  value: Region
  label: string
  emoji: string
  currency: string
  enabled: boolean
  countries: string[] // Codes pays ISO appartenant à cette région
}

/**
 * Alias backward-compat
 */
export type ContinentConfig = RegionConfig

/**
 * Contexte de scope
 */
export interface ScopeContext {
  scope: Scope
  region: Region
  /** @deprecated utiliser region */
  continent: Region
  isEurope: boolean
  isUEMOA: boolean
  isCEMAC: boolean
  isCFA: boolean // isUEMOA || isCEMAC
  isCanada: boolean
  /** @deprecated utiliser isCFA */
  isAfrique: boolean
}

/**
 * Données avec scope région
 */
export interface ScopedData<T> {
  scope: Scope
  region: Region
  /** @deprecated utiliser region */
  continent: Region
  data: T
  timestamp?: string
}

/**
 * Paramètres API avec région
 */
export interface ScopedApiParams {
  region: Region
  /** @deprecated utiliser region */
  continent: Region
  [key: string]: any
}
