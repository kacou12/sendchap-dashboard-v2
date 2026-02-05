import type { PostLoginResponseUser } from '@/shared/types/user.types'
import { z } from 'zod'
import type { loginSchema } from './auth-schema'

export type LoginForm = z.infer<typeof loginSchema>

// PostLoginResponseWeb
type PostLoginResponseWeb = {
  // PostLoginResponseUser
  access_token: string
  token_type: string
  duration: string
  deviceId: string
}
// PostLoginRequestWeb
export type LoginRequest = LoginForm & {}

export type LoginResponse = PostLoginResponseWeb & {
  user: AuthResponse
}

export type RefreshTokenRequest = {
  grantType: 'refresh_token'
  clientId: string
  clientSecret: string
  refreshToken: string
}

export type RefreshTokenResponse = {
  accessToken: string
  refreshToken: string
  expiresAt: string
  deviceId: string
}
export type AdminPolicyResponse = {
  action: string
  object: string
  subject: string
}
export type AdminPolicyPayload = {
  action: string
  object: string
  subject: string
}

// PostLoginResponseUser
export type AuthResponse = PostLoginResponseUser & {}

export interface AccountVerification {}
export interface ValidatedPhoneNumber {
  /**
   * Validated phone number id
   */
  id: string
  /**
   * Validated phone number name
   */
  name: string
  /**
   * User phone number (digits only)
   */
  phone: string
  /**
   * Validated phone number country code
   */
  country_code: string
}
