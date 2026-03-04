import type { CorridorStatus } from '../../../services/corridors-type'

interface StatusStyle {
  label: string
  color: string
  textColor: string
  border: string
}

export const CORRIDOR_STATUS_MAP: Record<CorridorStatus, StatusStyle> = {
  active: {
    label: 'Actif',
    color: '#E9F9F3',
    textColor: '#00bc7d',
    border: '#D1EEE4',
  },
  limited: {
    label: 'Limité',
    color: '#FEF1E8',
    textColor: '#ff6900',
    border: '#FCDFCD',
  },
  inactive: {
    label: 'Inactif',
    color: '#FFCDD2',
    textColor: '#D32F2F',
    border: '#FF9E80',
  },
}
