import type { UserCountry } from '@/shared/types/user.types'
import type {
  PostCreateCountryRequest,
  PutUpdateCountryRequestWeb,
} from '@/shared/types/country.types'

// export type CountryResponse = TransactionCountry & {}
export type CountryResponse = UserCountry & {}

// '"BJ" | "SN" | "TG" | "ML" | "CI" | "BF" | undefined'
export type CountryUpdatePayload = PutUpdateCountryRequestWeb & {}
export type CountryRequest = PostCreateCountryRequest & {}
