export type WalletStatus = 'normal' | 'attention' | 'critique'

export type WalletNetwork = {
  name: string
  balance: number
  is_active: boolean
}

export type WalletCountry = {
  country_code: string
  country_name: string
  balance: number
  balance_min: number
  balance_max: number
  entries_24h: number
  exits_24h: number
  status: WalletStatus
  networks: WalletNetwork[]
}

export type WalletStats = {
  total_balance: number
  entries_24h: number
  exits_24h: number
  alerts_count: number
}
