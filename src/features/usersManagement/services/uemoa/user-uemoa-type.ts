import type { CountryResponse } from '@/features/countries/services/countries-type'
import type { FullUserResponse } from '../user-type'

export type UserUemoaResponse = FullUserResponse & {
  country?: CountryResponse
  kyc_status: 'verified' | 'in_progress' | 'pending'
  total_volume: number
  transaction_count: number
}
