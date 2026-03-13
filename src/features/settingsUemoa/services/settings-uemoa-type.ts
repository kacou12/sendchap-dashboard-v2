// ─── Profile ──────────────────────────────────────────────────────────────────

export interface SettingsProfile {
  full_name: string
  role: string
  email: string
  phone: string
  avatar_url?: string
}

export interface UpdateProfilePayload {
  full_name: string
  email: string
  phone: string
}

// ─── Security ─────────────────────────────────────────────────────────────────

export interface UpdatePasswordPayload {
  current_password: string
  new_password: string
  confirm_password: string
}

export interface SecurityOptions {
  two_factor_enabled: boolean
  session_expiry: string
  ip_restriction_enabled: boolean
}

// ─── Notifications ────────────────────────────────────────────────────────────

export interface NotificationPreferences {
  email_enabled: boolean
  sms_enabled: boolean
  alert_critical: boolean
  alert_warning: boolean
  report_daily: boolean
  report_weekly: boolean
}

// ─── Region ───────────────────────────────────────────────────────────────────

export interface RegionSettings {
  default_currency: string
  language: string
  timezone: string
}

// ─── Users & Roles ───────────────────────────────────────────────────────────

export type UserRoleName = 'super_admin' | 'administrateur' | 'manager' | 'agent' | 'lecteur'
export type UserStatus = 'actif' | 'inactif'

export interface RoleInfo {
  id: string
  name: UserRoleName
  label: string
  description: string
  color: string
}

export interface SettingsUser {
  id: string
  full_name: string
  email: string
  country_iso: string
  role: UserRoleName
  role_label: string
  status: UserStatus
}

export interface AddUserPayload {
  full_name: string
  email: string
  country_iso: string
  role: UserRoleName
}

// ─── Permissions ──────────────────────────────────────────────────────────────

export type PermissionAction = 'voir' | 'creer' | 'modifier' | 'supprimer' | 'exporter'

export interface ModulePermission {
  module_id: string
  module_label: string
  module_description: string
  voir: boolean
  creer: boolean
  modifier: boolean
  supprimer: boolean
  exporter: boolean
}

export interface RolePermissions {
  role: UserRoleName
  modules: ModulePermission[]
}

export interface RoleSummary {
  role: UserRoleName
  label: string
  description: string
  color: string
  percentage: number
  granted: number
  total: number
}
