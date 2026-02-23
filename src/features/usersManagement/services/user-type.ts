import { z } from 'zod'

import type { userSchema } from './user-schema'
import type {
  GetUserByIdResponseWeb,
  GetUserStatsResponseWeb,
  PostSearchUserResponseItems,
  PutUpdateUserRequestWeb,
  UserDailyStats,
  UserMonthlyStats,
} from '@/shared/types/user.types'
import type { PaginationRequest } from '@/core/constants/global.type'
import type { CountryResponse } from '@/features/countries/services/countries-type'

export type UserForm = z.infer<typeof userSchema>

export type UserRequest = UserForm & {
  country_id: string
}
export enum VerificationStatusEnum {
  UNVERIFIED = 'unverified',
  VERIFIED = 'verified',
}

// payload used for filter or get user
export type PostSearchUserRequestWeb = {
  /**
   * A string to search for user
   */
  query?: string
  pagination: PaginationRequest
  /**
   * User country id
   */
  country_id: string
  /**
   * User active
   */
  active?: boolean
  /**
   * User has pin
   */
  has_pin?: boolean
  /**
   * User profile completed
   */
  profile_completed?: boolean
  /**
   * User phone verified
   */
  phone_verified?: boolean
}

export type Pagination = {
  /**
   * The max number of elements to get
   */
  limit: number
  /**
   * The current page number
   */
  page: number
  /**
   * The order to use
   */
  order?:
    | 'id'
    | 'created_at'
    | 'last_login'
    | 'verification_status'
    | 'phone'
    | 'email'
    | 'firstname'
    | 'lastname'
    | 'active'
  /**
   * The sort direction to use
   */
  direction?: 'asc' | 'desc'
  //@ts-ignore
  //[k: string]: any
}

// GetUserStatsResponseWeb
export type UsersStatsResponse = GetUserStatsResponseWeb & {}

// PutUpdateUserRequestWeb
export type UserUpdatePayload = PutUpdateUserRequestWeb & {}

// PostSearchUserResponseItems
export type UserResponse = PostSearchUserResponseItems & {}

export type FullUserResponse = GetUserByIdResponseWeb & {}

// UserMonthlyStats
export type MonthlyStat = UserMonthlyStats & {
  month: string
  year: number
  user_count: number
}

// UserDailyStats
export type DailyStat = UserDailyStats & {
  date: string
  day_name: string
  user_count: number
}

export type UserRemittanceResponse = FullUserResponse & {
  country?: CountryResponse
  kyc_status: 'verified' | 'in_progress' | 'pending'
  total_volume: number
  transaction_count: number
}
