import type { Region, RegionConfig } from '@/core/config/region/region.types'

/**
 * Mapping des noms de pays (normalisés) vers leur région monétaire
 */
export const COUNTRY_NAME_TO_REGION: Record<string, Region> = {
  // === UEMOA (XOF) ===
  senegal: 'uemoa',
  sénégal: 'uemoa',
  "cote d'ivoire": 'uemoa',
  "côte d'ivoire": 'uemoa',
  mali: 'uemoa',
  'burkina faso': 'uemoa',
  burkina: 'uemoa',
  niger: 'uemoa',
  togo: 'uemoa',
  benin: 'uemoa',
  bénin: 'uemoa',

  // === CEMAC (XAF) ===
  cameroun: 'cemac',
  cameroon: 'cemac',
  gabon: 'cemac',
  congo: 'cemac',
  'république du congo': 'cemac',
  tchad: 'cemac',
  chad: 'cemac',
  centrafrique: 'cemac',
  'république centrafricaine': 'cemac',

  // === EUROPE (EUR) ===
  france: 'europe',
  belgique: 'europe',
  belgium: 'europe',

  // === CANADA (CAD) ===
  canada: 'canada',
}

/**
 * Mapping des codes pays ISO vers leur région monétaire
 */
export const COUNTRY_CODE_TO_REGION: Record<string, Region> = {
  // === UEMOA (XOF) ===
  SN: 'uemoa', // Sénégal
  CI: 'uemoa', // Côte d'Ivoire
  ML: 'uemoa', // Mali
  BF: 'uemoa', // Burkina Faso
  NE: 'uemoa', // Niger
  TG: 'uemoa', // Togo
  BJ: 'uemoa', // Bénin

  // === CEMAC (XAF) ===
  CM: 'cemac', // Cameroun
  GA: 'cemac', // Gabon
  CG: 'cemac', // Congo-Brazzaville
  TD: 'cemac', // Tchad
  CF: 'cemac', // Centrafrique

  // === EUROPE (EUR) ===
  FR: 'europe', // France
  BE: 'europe', // Belgique

  // === CANADA (CAD) ===
  CA: 'canada', // Canada
}

/**
 * Configuration des régions monétaires
 */
export const REGIONS_CONFIG: RegionConfig[] = [
  {
    value: 'uemoa',
    label: 'UEMOA',
    emoji: '🌍',
    currency: 'XOF',
    enabled: true,
    countries: ['SN', 'CI', 'ML', 'BF', 'NE', 'TG', 'BJ'],
  },
  {
    value: 'cemac',
    label: 'CEMAC',
    emoji: '🌍',
    currency: 'XAF',
    enabled: true,
    countries: ['CM', 'GA', 'CG', 'TD', 'CF'],
  },
  {
    value: 'europe',
    label: 'Europe',
    emoji: '🇪🇺',
    currency: 'EUR',
    enabled: true,
    countries: ['FR', 'BE'],
  },
  {
    value: 'canada',
    label: 'Canada',
    emoji: '🇨🇦',
    currency: 'CAD',
    enabled: true,
    countries: ['CA'],
  },
]

/**
 * Région par défaut
 */
export const DEFAULT_REGION: Region = 'uemoa'

/**
 * Liste des régions valides
 */
export const VALID_REGIONS: Region[] = ['uemoa', 'cemac', 'europe', 'canada']

/**
 * Obtenir les régions actives
 */
export function getEnabledRegions(): Region[] {
  return REGIONS_CONFIG.filter((r) => r.enabled).map((r) => r.value)
}

/**
 * Fonction utilitaire pour normaliser un nom de pays
 */
export function normalizeCountryName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

/**
 * Fonction pour obtenir la région monétaire d'un pays
 */
export function getCountryRegion(country: {
  name: string
  code?: string
  iso_code?: string
}): Region {
  // 1. Essayer par code pays (plus fiable)
  const code = (country.code || country.iso_code || '').toUpperCase()
  if (code && COUNTRY_CODE_TO_REGION[code]) {
    return COUNTRY_CODE_TO_REGION[code]
  }

  // 2. Essayer par nom normalisé
  const normalizedName = normalizeCountryName(country.name)
  if (COUNTRY_NAME_TO_REGION[normalizedName]) {
    return COUNTRY_NAME_TO_REGION[normalizedName]
  }

  // 3. Région par défaut
  console.warn(`Region not found for country: ${country.name} (${code})`)
  return DEFAULT_REGION
}

/**
 * Type guard pour vérifier si une valeur est une région valide
 */
export function isValidRegion(value: string): value is Region {
  return VALID_REGIONS.includes(value as Region)
}

/**
 * Obtenir la configuration d'une région
 * @example getRegionConfig('uemoa') // { value: 'uemoa', label: 'UEMOA', emoji: '🌍', currency: 'XOF', enabled: true, countries: ['SN', 'CI', 'ML', 'BF', 'NE', 'TG', 'BJ'] }
 * @example getRegionConfig('europe') // { value: 'europe', label: 'Europe', emoji: '🇪🇺', currency: 'EUR', enabled: true, countries: ['FR', 'BE'] }
 */
export function getRegionConfig(region: Region): RegionConfig {
  return REGIONS_CONFIG.find((r) => r.value === region)!
}
