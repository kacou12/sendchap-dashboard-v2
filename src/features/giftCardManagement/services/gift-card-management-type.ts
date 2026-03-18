export interface GiftCardVariantItem {
  id: string
  name: string
  country: string
  priceEur: number
  priceXof: number
  margin: number
  isActive: boolean
  isVisibleOnApp: boolean
}

export interface GiftCardBrand {
  id: string
  name: string
  category: string
  brandColor: string
  region: string
  variants: GiftCardVariantItem[]
}

export interface CreateGiftCardForm {
  name: string
  region: string
}
