import type { Continent, ContinentConfig } from '@/shared/types/continent.types'

/**
 * Mapping des noms de pays (normalisés) vers leur continent
 * Utilisé pour enrichir les pays récupérés de l'API
 */
export const COUNTRY_NAME_TO_CONTINENT: Record<string, Continent> = {
  // === AFRIQUE ===
  senegal: 'afrique',
  sénégal: 'afrique',
  "cote d'ivoire": 'afrique',
  "côte d'ivoire": 'afrique',
  mali: 'afrique',
  'burkina faso': 'afrique',
  burkina: 'afrique',
  niger: 'afrique',
  togo: 'afrique',
  benin: 'afrique',
  bénin: 'afrique',
  guinee: 'afrique',
  guinée: 'afrique',
  cameroun: 'afrique',
  cameroon: 'afrique',
  gabon: 'afrique',
  congo: 'afrique',
  'république du congo': 'afrique',
  'république démocratique du congo': 'afrique',
  rdc: 'afrique',
  tchad: 'afrique',
  chad: 'afrique',
  centrafrique: 'afrique',
  'république centrafricaine': 'afrique',
  mauritanie: 'afrique',
  mauritania: 'afrique',
  ghana: 'afrique',
  nigeria: 'afrique',
  nigéria: 'afrique',
  kenya: 'afrique',
  tanzanie: 'afrique',
  tanzania: 'afrique',
  ouganda: 'afrique',
  uganda: 'afrique',
  rwanda: 'afrique',
  burundi: 'afrique',
  ethiopie: 'afrique',
  éthiopie: 'afrique',
  ethiopia: 'afrique',
  somalie: 'afrique',
  somalia: 'afrique',
  'afrique du sud': 'afrique',
  'south africa': 'afrique',
  maroc: 'afrique',
  morocco: 'afrique',
  algerie: 'afrique',
  algérie: 'afrique',
  algeria: 'afrique',
  tunisie: 'afrique',
  tunisia: 'afrique',
  egypte: 'afrique',
  égypte: 'afrique',
  egypt: 'afrique',
  libye: 'afrique',
  libya: 'afrique',

  // === EUROPE (France et Belgique uniquement pour l'instant) ===
  france: 'europe',
  belgique: 'europe',
  belgium: 'europe',

  // === AMÉRIQUE ===
  canada: 'amerique',
  'états-unis': 'amerique',
  'etats-unis': 'amerique',
  usa: 'amerique',
  'united states': 'amerique',
  mexique: 'amerique',
  mexico: 'amerique',
  bresil: 'amerique',
  brésil: 'amerique',
  brazil: 'amerique',
  argentine: 'amerique',
  argentina: 'amerique',
  chili: 'amerique',
  chile: 'amerique',
  colombie: 'amerique',
  colombia: 'amerique',
  perou: 'amerique',
  pérou: 'amerique',
  peru: 'amerique',
  venezuela: 'amerique',
  equateur: 'amerique',
  équateur: 'amerique',
  ecuador: 'amerique',

  // === ASIE ===
  chine: 'asie',
  china: 'asie',
  japon: 'asie',
  japan: 'asie',
  inde: 'asie',
  india: 'asie',
  coree: 'asie',
  corée: 'asie',
  korea: 'asie',
  'coree du sud': 'asie',
  'corée du sud': 'asie',
  'south korea': 'asie',
  thailande: 'asie',
  thaïlande: 'asie',
  thailand: 'asie',
  vietnam: 'asie',
  'viêt nam': 'asie',
  philippines: 'asie',
  indonesie: 'asie',
  indonésie: 'asie',
  indonesia: 'asie',
  malaisie: 'asie',
  malaysia: 'asie',
  singapour: 'asie',
  singapore: 'asie',
  pakistan: 'asie',
  bangladesh: 'asie',

  // === OCÉANIE ===
  australie: 'oceanie',
  australia: 'oceanie',
  'nouvelle-zelande': 'oceanie',
  'nouvelle-zélande': 'oceanie',
  'new zealand': 'oceanie',
  fidji: 'oceanie',
  fiji: 'oceanie',
  'papouasie-nouvelle-guinée': 'oceanie',
  'papua new guinea': 'oceanie',
}

/**
 * Mapping des codes pays ISO vers leur continent
 * Plus fiable que le nom du pays
 */
export const COUNTRY_CODE_TO_CONTINENT: Record<string, Continent> = {
  // === AFRIQUE ===
  SN: 'afrique', // Sénégal
  CI: 'afrique', // Côte d'Ivoire
  ML: 'afrique', // Mali
  BF: 'afrique', // Burkina Faso
  NE: 'afrique', // Niger
  TG: 'afrique', // Togo
  BJ: 'afrique', // Bénin
  GN: 'afrique', // Guinée
  CM: 'afrique', // Cameroun
  GA: 'afrique', // Gabon
  CG: 'afrique', // Congo
  CD: 'afrique', // RDC
  TD: 'afrique', // Tchad
  CF: 'afrique', // Centrafrique
  MR: 'afrique', // Mauritanie
  GH: 'afrique', // Ghana
  NG: 'afrique', // Nigeria
  KE: 'afrique', // Kenya
  TZ: 'afrique', // Tanzanie
  UG: 'afrique', // Ouganda
  RW: 'afrique', // Rwanda
  BI: 'afrique', // Burundi
  ET: 'afrique', // Ethiopie
  SO: 'afrique', // Somalie
  ZA: 'afrique', // Afrique du Sud
  MA: 'afrique', // Maroc
  DZ: 'afrique', // Algérie
  TN: 'afrique', // Tunisie
  EG: 'afrique', // Egypte
  LY: 'afrique', // Libye

  // === EUROPE ===
  FR: 'europe', // France
  BE: 'europe', // Belgique

  // === AMÉRIQUE ===
  CA: 'amerique', // Canada
  US: 'amerique', // USA
  MX: 'amerique', // Mexique
  BR: 'amerique', // Brésil
  AR: 'amerique', // Argentine
  CL: 'amerique', // Chili
  CO: 'amerique', // Colombie
  PE: 'amerique', // Pérou
  VE: 'amerique', // Venezuela
  EC: 'amerique', // Équateur

  // === ASIE ===
  CN: 'asie', // Chine
  JP: 'asie', // Japon
  IN: 'asie', // Inde
  KR: 'asie', // Corée du Sud
  TH: 'asie', // Thaïlande
  VN: 'asie', // Vietnam
  PH: 'asie', // Philippines
  ID: 'asie', // Indonésie
  MY: 'asie', // Malaisie
  SG: 'asie', // Singapour
  PK: 'asie', // Pakistan
  BD: 'asie', // Bangladesh

  // === OCÉANIE ===
  AU: 'oceanie', // Australie
  NZ: 'oceanie', // Nouvelle-Zélande
  FJ: 'oceanie', // Fidji
  PG: 'oceanie', // Papouasie-Nouvelle-Guinée
}

/**
 * Configuration des continents
 */
export const CONTINENTS_CONFIG: ContinentConfig[] = [
  {
    value: 'afrique',
    label: 'Afrique',
    emoji: '🌍',
    enabled: true,
    countries: ['SN', 'CI', 'ML', 'BF', 'NE', 'TG', 'BJ', 'GN', 'CM', 'GA', 'CG', 'CD'],
  },
  {
    value: 'europe',
    label: 'Europe',
    emoji: '🇪🇺',
    enabled: true,
    countries: ['FR', 'BE'], // France et Belgique uniquement
  },
  {
    value: 'amerique',
    label: 'Amérique',
    emoji: '🌎',
    enabled: false, // À activer plus tard
    countries: ['CA', 'US', 'MX', 'BR'],
  },
  {
    value: 'asie',
    label: 'Asie',
    emoji: '🌏',
    enabled: false, // À activer plus tard
    countries: ['CN', 'JP', 'IN', 'KR'],
  },
  {
    value: 'oceanie',
    label: 'Océanie',
    emoji: '🌏',
    enabled: false, // À activer plus tard
    countries: ['AU', 'NZ'],
  },
]

/**
 * Liste des continents valides
 */
export const VALID_CONTINENTS: Continent[] = ['afrique', 'europe', 'amerique', 'asie', 'oceanie']

/**
 * Obtenir les continents actuellement actifs
 */
export function getEnabledContinents(): Continent[] {
  return CONTINENTS_CONFIG.filter((c) => c.enabled).map((c) => c.value)
}

/**
 * Continent par défaut
 */
export const DEFAULT_CONTINENT: Continent = 'afrique'

/**
 * Fonction utilitaire pour normaliser un nom de pays
 */
export function normalizeCountryName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Enlever les accents
}

/**
 * Fonction pour obtenir le continent d'un pays
 */
export function getCountryContinent(country: {
  name: string
  code?: string
  iso_code?: string
}): Continent {
  // 1. Essayer par code pays (plus fiable)
  const code = (country.code || country.iso_code || '').toUpperCase()
  if (code && COUNTRY_CODE_TO_CONTINENT[code]) {
    return COUNTRY_CODE_TO_CONTINENT[code]
  }

  // 2. Essayer par nom normalisé
  const normalizedName = normalizeCountryName(country.name)
  if (COUNTRY_NAME_TO_CONTINENT[normalizedName]) {
    return COUNTRY_NAME_TO_CONTINENT[normalizedName]
  }

  // 3. Continent par défaut
  console.warn(`Continent not found for country: ${country.name} (${code})`)
  return DEFAULT_CONTINENT
}

/**
 * Type guard pour vérifier si une valeur est un continent valide
 */
export function isValidContinent(value: string): value is Continent {
  return VALID_CONTINENTS.includes(value as Continent)
}
