export const GiftCardManagementRouteApi = {
  default: 'gift-card-management',
} as const

export const GIFT_CARD_REGION_OPTIONS = [
  { name: 'UEMOA', value: 'uemoa' },
  { name: 'CEMAC', value: 'cemac' },
  { name: 'Europe', value: 'europe' },
  { name: 'Canada', value: 'canada' },
] as const

export const CATEGORY_STYLE_MAP: Record<string, string> = {
  Shopping: 'bg-blue-100 text-blue-600',
  Streaming: 'bg-red-100 text-red-600',
  Musique: 'bg-green-100 text-green-600',
  Jeux: 'bg-orange-100 text-orange-600',
  Voyage: 'bg-purple-100 text-purple-600',
}
