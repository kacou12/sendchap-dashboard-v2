import type {
  SettingsProfile,
  SecurityOptions,
  NotificationPreferences,
  RegionSettings,
  RoleInfo,
  SettingsUser,
  RolePermissions,
  ModulePermission,
} from './settings-uemoa-type'

// ─── API routes ───────────────────────────────────────────────────────────────

export const SettingsUemoaRouteApi = {
  default: '/admin/api/v1/settings/uemoa',
  profile: '/admin/api/v1/settings/profile',
  password: '/admin/api/v1/settings/password',
  security: '/admin/api/v1/settings/security',
  notifications: '/admin/api/v1/settings/notifications',
  region: '/admin/api/v1/settings/region',
  users: '/admin/api/v1/settings/users',
  permissions: '/admin/api/v1/settings/permissions',
} as const

// ─── Roles config ─────────────────────────────────────────────────────────────

export const ROLES_CONFIG: RoleInfo[] = [
  {
    id: 'super_admin',
    name: 'super_admin',
    label: 'Super Admin',
    description: 'Acces complet a toutes les fonctionnalites',
    color: '#ef4444',
  },
  {
    id: 'administrateur',
    name: 'administrateur',
    label: 'Administrateur',
    description: 'Gestion des operations et configurations',
    color: '#22c55e',
  },
  {
    id: 'manager',
    name: 'manager',
    label: 'Manager',
    description: 'Supervision et rapports',
    color: '#3b82f6',
  },
  {
    id: 'agent',
    name: 'agent',
    label: 'Agent',
    description: 'Operations de base',
    color: '#f97316',
  },
  {
    id: 'lecteur',
    name: 'lecteur',
    label: 'Lecteur',
    description: 'Consultation uniquement',
    color: '#6b7280',
  },
]

// ─── Session expiry options ───────────────────────────────────────────────────

export const SESSION_EXPIRY_OPTIONS = [
  { name: '15 min', value: '15' },
  { name: '30 min', value: '30' },
  { name: '1 heure', value: '60' },
  { name: '2 heures', value: '120' },
  { name: '8 heures', value: '480' },
]

// ─── Currency options ─────────────────────────────────────────────────────────

export const CURRENCY_OPTIONS = [
  { name: 'XOF - Franc CFA', value: 'XOF' },
  { name: 'EUR - Euro', value: 'EUR' },
  { name: 'USD - Dollar', value: 'USD' },
]

// ─── Language options ─────────────────────────────────────────────────────────

export const LANGUAGE_OPTIONS = [
  { name: 'Francais', value: 'fr' },
  { name: 'English', value: 'en' },
]

// ─── Timezone options ─────────────────────────────────────────────────────────

export const TIMEZONE_OPTIONS = [
  { name: 'GMT+0 (Dakar, Abidjan)', value: 'Africa/Dakar' },
  { name: 'GMT+1 (Niamey, Ndjamena)', value: 'Africa/Niamey' },
  { name: 'GMT+2 (Kampala)', value: 'Africa/Kampala' },
  { name: 'GMT+3 (Nairobi)', value: 'Africa/Nairobi' },
]

// ─── Modules list ─────────────────────────────────────────────────────────────

export const MODULES_LIST: Pick<ModulePermission, 'module_id' | 'module_label' | 'module_description'>[] = [
  { module_id: 'dashboard', module_label: 'Tableau de bord', module_description: "Vue d'ensemble et statistiques" },
  { module_id: 'transactions', module_label: 'Transactions', module_description: 'Gestion des transferts' },
  { module_id: 'users', module_label: 'Utilisateurs', module_description: 'Gestion des clients' },
  { module_id: 'corridors', module_label: 'Corridors', module_description: 'Configuration des routes' },
  { module_id: 'rates', module_label: 'Taux et Frais', module_description: 'Configuration tarifaire' },
  { module_id: 'switch', module_label: 'Switch Agregateurs', module_description: 'Gestion des operateurs' },
  { module_id: 'reports', module_label: 'Rapports', module_description: 'Generation de rapports' },
  { module_id: 'conformity', module_label: 'Conformite', module_description: 'KYC/AML et alertes' },
  { module_id: 'settings', module_label: 'Parametres', module_description: 'Configuration systeme' },
]

// ─── Mock data ────────────────────────────────────────────────────────────────

export const SETTINGS_PROFILE_MOCK: SettingsProfile = {
  full_name: 'Admin UEMOA',
  role: 'Administrateur',
  email: 'admin@remitflow.com',
  phone: '+221 77 000 00 00',
}

export const SETTINGS_SECURITY_MOCK: SecurityOptions = {
  two_factor_enabled: true,
  session_expiry: '30',
  ip_restriction_enabled: false,
}

export const SETTINGS_NOTIFICATIONS_MOCK: NotificationPreferences = {
  email_enabled: true,
  sms_enabled: true,
  alert_critical: true,
  alert_warning: true,
  report_daily: false,
  report_weekly: true,
}

export const SETTINGS_REGION_MOCK: RegionSettings = {
  default_currency: 'XOF',
  language: 'fr',
  timezone: 'Africa/Dakar',
}

export const SETTINGS_USERS_MOCK: SettingsUser[] = [
  {
    id: '1',
    full_name: 'Amadou Diop',
    email: 'amadou.diop@remitflow.com',
    country_iso: 'sn',
    role: 'administrateur',
    role_label: 'Administrateur',
    status: 'actif',
  },
  {
    id: '2',
    full_name: 'Fatou Sene',
    email: 'fatou.sene@remitflow.com',
    country_iso: 'ci',
    role: 'manager',
    role_label: 'Manager',
    status: 'actif',
  },
  {
    id: '3',
    full_name: 'Moussa Kone',
    email: 'moussa.kone@remitflow.com',
    country_iso: 'ml',
    role: 'agent',
    role_label: 'Agent',
    status: 'actif',
  },
  {
    id: '4',
    full_name: 'Awa Traore',
    email: 'awa.traore@remitflow.com',
    country_iso: 'bf',
    role: 'agent',
    role_label: 'Agent',
    status: 'inactif',
  },
  {
    id: '5',
    full_name: 'Ibrahima Ba',
    email: 'ibrahima.ba@remitflow.com',
    country_iso: 'sn',
    role: 'lecteur',
    role_label: 'Lecteur',
    status: 'actif',
  },
]

// ─── Permissions mock per role ────────────────────────────────────────────────

function buildModules(overrides: Partial<Record<string, Partial<ModulePermission>>>): ModulePermission[] {
  return MODULES_LIST.map((m) => ({
    module_id: m.module_id,
    module_label: m.module_label,
    module_description: m.module_description,
    voir: false,
    creer: false,
    modifier: false,
    supprimer: false,
    exporter: false,
    ...(overrides[m.module_id] ?? {}),
  }))
}

export const SETTINGS_PERMISSIONS_MOCK: Record<string, RolePermissions> = {
  super_admin: {
    role: 'super_admin',
    modules: buildModules({
      dashboard: { voir: true, creer: true, modifier: true, supprimer: true, exporter: true },
      transactions: { voir: true, creer: true, modifier: true, supprimer: true, exporter: true },
      users: { voir: true, creer: true, modifier: true, supprimer: true, exporter: true },
      corridors: { voir: true, creer: true, modifier: true, supprimer: true, exporter: false },
      rates: { voir: true, creer: true, modifier: true, supprimer: true, exporter: false },
      switch: { voir: true, creer: true, modifier: true, supprimer: true, exporter: false },
      reports: { voir: true, creer: true, modifier: false, supprimer: false, exporter: true },
      conformity: { voir: true, creer: false, modifier: true, supprimer: true, exporter: true },
      settings: { voir: true, creer: true, modifier: true, supprimer: false, exporter: false },
    }),
  },
  administrateur: {
    role: 'administrateur',
    modules: buildModules({
      dashboard: { voir: true, creer: false, modifier: false, supprimer: false, exporter: true },
      transactions: { voir: true, creer: true, modifier: true, supprimer: false, exporter: true },
      users: { voir: true, creer: true, modifier: true, supprimer: false, exporter: true },
      corridors: { voir: true, creer: true, modifier: true, supprimer: false, exporter: false },
      rates: { voir: true, creer: true, modifier: true, supprimer: false, exporter: false },
      switch: { voir: true, creer: true, modifier: true, supprimer: false, exporter: false },
      reports: { voir: true, creer: true, modifier: false, supprimer: false, exporter: true },
      conformity: { voir: true, creer: false, modifier: true, supprimer: false, exporter: true },
      settings: { voir: true, creer: false, modifier: true, supprimer: false, exporter: false },
    }),
  },
  manager: {
    role: 'manager',
    modules: buildModules({
      dashboard: { voir: true, creer: false, modifier: false, supprimer: false, exporter: true },
      transactions: { voir: true, creer: false, modifier: false, supprimer: false, exporter: true },
      users: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      corridors: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      rates: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      switch: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      reports: { voir: true, creer: true, modifier: false, supprimer: false, exporter: true },
      conformity: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      settings: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
    }),
  },
  agent: {
    role: 'agent',
    modules: buildModules({
      dashboard: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      transactions: { voir: true, creer: true, modifier: false, supprimer: false, exporter: false },
      users: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      corridors: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      rates: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      switch: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      reports: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      conformity: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      settings: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
    }),
  },
  lecteur: {
    role: 'lecteur',
    modules: buildModules({
      dashboard: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      transactions: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      users: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      corridors: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      rates: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      switch: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      reports: { voir: true, creer: false, modifier: false, supprimer: false, exporter: false },
      conformity: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
      settings: { voir: false, creer: false, modifier: false, supprimer: false, exporter: false },
    }),
  },
}

// ─── Role summary helper ──────────────────────────────────────────────────────

export function getRoleSummaries() {
  const TOTAL_PERMISSIONS = MODULES_LIST.length * 5

  return ROLES_CONFIG.map((role) => {
    const perms = SETTINGS_PERMISSIONS_MOCK[role.id]
    const granted = perms
      ? perms.modules.reduce((acc, m) => {
          return (
            acc +
            [m.voir, m.creer, m.modifier, m.supprimer, m.exporter].filter(Boolean).length
          )
        }, 0)
      : 0
    return {
      role: role.name,
      label: role.label,
      description: role.description,
      color: role.color,
      percentage: Math.round((granted / TOTAL_PERMISSIONS) * 100),
      granted,
      total: TOTAL_PERMISSIONS,
    }
  })
}
