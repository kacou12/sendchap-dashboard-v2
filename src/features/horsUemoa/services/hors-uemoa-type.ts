export type HorsUemoaStatus = 'active' | 'pending' | 'inactive'
export type HorsUemoaZone = 'cemac' | 'europe' | 'amerique_nord'

export interface HorsUemoaPartner {
  id: string
  name: string
  color: string
  logo?: string
}

export interface HorsUemoaDestination {
  id: string
  country_name: string
  iso_code: string
  zone: HorsUemoaZone
  currency: string
  partner: HorsUemoaPartner
  fixed_fee: number
  variable_fee: number
  status: HorsUemoaStatus
  active: boolean
}

export interface CreateHorsUemoaDestinationPayload {
  country_name: string
  iso_code: string
  zone: HorsUemoaZone
  currency: string
  partner_id: string
  fixed_fee: number
  variable_fee: number
}

export interface UpdateHorsUemoaDestinationPayload {
  partner_id: string
  fixed_fee: number
  variable_fee: number
  status: HorsUemoaStatus
  active: boolean
}

export interface HorsUemoaZoneConfig {
  id: HorsUemoaZone
  label: string
  description: string
  currency: string
}

export const HORS_UEMOA_ZONES: HorsUemoaZoneConfig[] = [
  {
    id: 'cemac',
    label: 'Zone CEMAC',
    description: "Communauté Economique et Monétaire de l'Afrique Centrale",
    currency: 'XAF',
  },
  {
    id: 'europe',
    label: 'Europe',
    description: 'Pays de la zone Euro et Europe occidentale',
    currency: 'EUR',
  },
  {
    id: 'amerique_nord',
    label: 'Amérique du Nord',
    description: 'Canada et États-Unis',
    currency: 'CAD/USD',
  },
]
