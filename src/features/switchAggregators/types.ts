export interface OperatorConfig {
  id: string
  name: string
  color: string
  logo?: string
  collecteActive: boolean
  collecteAvailable: boolean
  collecteAggregator: string
  transfertActive: boolean
  transfertAvailable: boolean
  transfertAggregator: string
}

export interface AggregatorOption {
  name: string
  value: string
  color: string
}

export interface CountryConfig {
  code: string
  name: string
  flag: string
  operators: OperatorConfig[]
}

export type TransactionType = 'collecte' | 'transfert'

export interface RoutingStats {
  collectes: number
  transferts: number
}
