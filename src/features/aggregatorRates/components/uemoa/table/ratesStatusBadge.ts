import type { RateStatus } from '../../../services/aggregator-rates-type'

export interface StatusStyle {
  label: string
  color: string
  textColor: string
  border: string
}

export const RATE_STATUS_MAP: Record<RateStatus, StatusStyle> = {
  active: {
    label: 'Actif',
    color: '#E9F9F3',
    textColor: '#00bc7d',
    border: '#D1EEE4',
  },
  inactive: {
    label: 'Inactif',
    color: '#FFCDD2',
    textColor: '#D32F2F',
    border: '#FF9E80',
  },
}
