import { AdminsRouteApi } from '@/features/admins/services/admins-constants'
import { DashboardRouteApi } from '@/features/dashboard/services/dashboard-constants'
import { v4 as uuidv4 } from 'uuid'
import { ref } from 'vue'

import { AuthRouteApi } from '@/features/auth/services/auth-constants'
import { CountriesRouteApi } from '@/features/countries/services/countries-constants'
import { AppRoute } from './app-route'

// import { BenefitRouteApi } from '@/services/benefit/benefit-constants'
// import { GiftCardRouteApi } from '@/services/giftcard/giftcard-constants'
// import { IssuerProviderRateRouteApi } from '@/services/issuer-provider-rate/Issuer-provider-rate-constants'
// import { NotificationsRouteApi } from '@/services/notifications/notification-constants'
// import {
//   ProviderRouteApi,
//   ProviderServiceAvailibilityRouteApi,
// } from '@/services/providers/provider-constants'
// import { TransactionRouteApi } from '@/services/transactions/transaction-constants'
// import { UserVerificationRouteApi } from '@/services/user-verification/user-verification-constants'

// import { AdminAlertsRouteApi } from '../admin-alerts/admin-alerts-constants'
// import { IssuerRouteApi } from '../issuers/issuer-constants'
// import { OperationLogRouteApi } from '../operation-logs/operation-log-constants'
// import { SettingsRouteApi } from '../settings/settings-constants'
// import { UserRouteApi } from './user-constants'

// Types
export interface Permission {
  id: string
  name: string
  description: string
  moduleId: number
  v1_object: string
  v2_action: string
  is_default?: boolean
  route_name?: string
}

interface Module {
  id: number
  name: string
}

const usedIds = new Set<string>()

// Fonction pour générer un UUID unique
function generateUniqueUUID(): string {
  let uuid = uuidv4()
  // Vérifier si l'UUID est déjà utilisé et en générer un nouveau si c'est le cas
  while (usedIds.has(uuid)) {
    uuid = uuidv4()
  }
  usedIds.add(uuid)
  return uuid
}

export const getPermissionInfo = (payload: { v1: string; v2: string }): Permission => {
  const findingPerm = permissions.value.find(
    (p) =>
      // p.v1_object.replace('/*/', '/').replace('/*', '') === payload.v1 &&
      p.v1_object === payload.v1 && p.v2_action === payload.v2,
  )
  return (
    findingPerm ??
    ({
      id: '',
      name: `${payload.v1}- ${payload.v2}`,
      description: '',
      moduleId: 0,
      v1_object: payload.v1,
      v2_action: payload.v2,
    } as Permission)
  )
}

export const getIdPermission = (payload: { v1: string; v2: string }): string | undefined => {
  return permissions.value.find(
    (p) =>
      // p.v1_object.replace('/*/', '/').replace('/*', '') === payload.v1 &&
      p.v1_object === payload.v1 && p.v2_action === payload.v2,
  )?.id
}

export const permissions = ref<Permission[]>([
  {
    id: generateUniqueUUID(),
    name: 'Voir tous les graphes',
    description: 'Accès en lecture seule',
    moduleId: 1,
    v1_object: DashboardRouteApi.default,
    v2_action: 'GET',
    route_name: AppRoute.DASHBOARD.name,
  },

  // Module Utilisateurs
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir tous les utilisateurs',
  //   description: 'Accès en lecture seule',
  //   moduleId: 2,
  //   v1_object: UserRouteApi.search,
  //   v2_action: 'POST',
  //   route_name: AppRoute.USERS_MANAGEMENT.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: "Voir les details d'un utilisateur",
  //   description: 'Accès en lecture seule',
  //   moduleId: 2,
  //   v1_object: UserRouteApi.getOneName,
  //   v2_action: 'GET',
  //   is_default: true,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: "Voir les stats d'un utilisateur",
  //   description: 'Accès en lecture seule',
  //   moduleId: 2,
  //   v1_object: UserRouteApi.getStats,
  //   v2_action: 'GET',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: "bloquer / debloquer ou modifier les infos d'un utilisateur",
  //   description: 'Accès en lecture seule',
  //   moduleId: 2,
  //   v1_object: UserRouteApi.getOneName,
  //   v2_action: 'PUT',
  // },
  // // Module Transactions
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les transactions récentes',
  //   description: 'Accès en lecture seule',
  //   moduleId: 3,
  //   v1_object: TransactionRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.RECENT_TRANSACTIONS.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: "Voir les transactions d'un utilisateur",
  //   description: 'Accès en lecture seule',
  //   moduleId: 3,
  //   v1_object: TransactionRouteApi.getOneName,
  //   v2_action: 'GET',
  //   route_name: AppRoute.RECENT_TRANSACTIONS_USER.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'valider / rejeter une transaction',
  //   description: "Modifier le statut d'une transaction",
  //   moduleId: 3,
  //   v1_object: TransactionRouteApi.updateStatusName,
  //   v2_action: 'PUT',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'relancer une transaction',
  //   description: "Relancer une transaction en cas d'echec ",
  //   moduleId: 3,
  //   v1_object: TransactionRouteApi.relaunchTransactionName,
  //   v2_action: 'POST',
  // },

  // // Module Notifications
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les notifications',
  //   description: 'Accès en lecture seule',
  //   moduleId: 4,
  //   v1_object: NotificationsRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.NOTIFICATIONS.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Créer des notifications',
  //   description: 'Ajouter de nouvelles notifications',
  //   moduleId: 4,
  //   v1_object: NotificationsRouteApi.default,
  //   v2_action: 'POST',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier une notification',
  //   description: 'Éditer le contenu',
  //   moduleId: 4,
  //   v1_object: NotificationsRouteApi.getOneName,
  //   v2_action: 'PUT',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Supprimer une notification',
  //   description: 'Supprimer définitivement',
  //   moduleId: 4,
  //   v1_object: NotificationsRouteApi.getOneName,
  //   v2_action: 'DELETE',
  // },

  // // Module Switch des agrégrateurs
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les parametres de collecte / transfert (switch des aggregateurs)',
  //   description: 'Changer la configuration',
  //   moduleId: 5,
  //   v1_object: ProviderServiceAvailibilityRouteApi.default,
  //   v2_action: 'GET',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier les parametres de collecte / transfert',
  //   description: 'Changer la configuration',
  //   moduleId: 5,
  //   v1_object: ProviderServiceAvailibilityRouteApi.default,
  //   v2_action: 'PUT',
  // },

  // // Module verification des utilisateurs (kyc)
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les verification des utilisateurs',
  //   description: 'Accès en lecture seule',
  //   moduleId: 6,
  //   v1_object: UserVerificationRouteApi.default,
  //   v2_action: 'POST',
  //   route_name: AppRoute.USER_VERIFICATION.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les stats des utilisateurs',
  //   description: 'Accès en lecture seule',
  //   moduleId: 6,
  //   v1_object: UserVerificationRouteApi.getStats,
  //   v2_action: 'GET',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Valider / Rejeter les verification des utilisateurs',
  //   description: 'Modifier le statut de vérification',
  //   moduleId: 6,
  //   v1_object: UserVerificationRouteApi.updateStatusName,
  //   v2_action: 'PUT',
  // },

  // // Module cartes cadeaux
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les transactions des cartes cadeaux',
  //   description: 'Accès en lecture seule',
  //   moduleId: 7,
  //   v1_object: GiftCardRouteApi.getAllTranxactions,
  //   v2_action: 'GET',
  //   route_name: AppRoute.GIFT_CARD_MANAGEMENT.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les stats des cartes cadeaux',
  //   description: 'Accès en lecture seule',
  //   moduleId: 7,
  //   v1_object: GiftCardRouteApi.getStats,
  //   v2_action: 'GET',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les types de cartes cadeaux ',
  //   description: 'Accès en lecture seule',
  //   moduleId: 7,
  //   v1_object: GiftCardRouteApi.getAll,
  //   v2_action: 'GET',
  // },

  // // Module benefices
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les benefices',
  //   description: 'Accès en lecture seule',
  //   moduleId: 8,
  //   v1_object: BenefitRouteApi.profitSummary,
  //   v2_action: 'GET',
  //   route_name: AppRoute.BENEFIT.name,
  // },

  // Module Administration
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les administrateurs',
  //   description: 'Accès en lecture seule',
  //   moduleId: 9,
  //   v1_object: AdminsRouteApi.adminsFilter,
  //   v2_action: 'GET',
  //   route_name: AppRoute.ADMINISTRATION.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: "Voir details d'un administrateur",
  //   description: 'Accès en lecture seule',
  //   moduleId: 9,
  //   v1_object: AdminsRouteApi.getOneName,
  //   v2_action: 'GET',
  //   route_name: AppRoute.ADMINISTRATION_USER.name,
  //   is_default: true,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: "modification de l'administrateur",
  //   description: "Modifier les informations d'un administrateur",
  //   moduleId: 9,
  //   // v1_object: AdminsRouteApi.adminsFilter,
  //   v1_object: AdminsRouteApi.getOneName,
  //   v2_action: 'PUT',
  //   is_default: true,
  // },

  // Module Pays
  {
    id: generateUniqueUUID(),
    name: 'Voir tous les pays',
    description: 'Accès en lecture seule',
    moduleId: 10,
    v1_object: CountriesRouteApi.default,
    v2_action: 'GET',
    route_name: AppRoute.COUNTRIES.name,
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Voir un pays',
    description: "Voir les details d'un pays",
    moduleId: 10,
    v1_object: CountriesRouteApi.getOneName,
    v2_action: 'GET',
    is_default: true,
  },

  {
    id: generateUniqueUUID(),
    name: 'Créer un pays',
    description: 'Ajouter un nouveau pays',
    moduleId: 10,
    v1_object: CountriesRouteApi.default,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Supprimer un pays',
    description: 'Supprimer définitivement',
    moduleId: 10,
    v1_object: CountriesRouteApi.getOneName,
    v2_action: 'DELETE',
  },

  // Module Émetteurs (Aggregateurs)
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir tous les aggregateurs',
  //   description: 'Accès en lecture seule',
  //   moduleId: 11,
  //   v1_object: IssuerRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.ISSUERS.name,
  //   is_default: true,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Créer un émetteur',
  //   description: 'Ajouter un nouvel aggregateur',
  //   moduleId: 11,
  //   v1_object: IssuerRouteApi.default,
  //   v2_action: 'POST',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier un aggregateur',
  //   description: 'Éditer les informations',
  //   moduleId: 11,
  //   v1_object: IssuerRouteApi.getOneName,
  //   v2_action: 'PUT',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Supprimer un aggregateur',
  //   description: 'Supprimer définitivement',
  //   moduleId: 11,
  //   v1_object: IssuerRouteApi.getOneName,
  //   v2_action: 'DELETE',
  // },

  // // Module Taux par aggregateurs
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir tous les Taux par aggregateurs',
  //   description: 'Accès en lecture seule',
  //   moduleId: 12,
  //   v1_object: IssuerProviderRateRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.ISSUER_PROVIDER_RATE.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Créer un taux',
  //   description: 'Ajouter un nouveau Taux par aggregateurs',
  //   moduleId: 12,
  //   v1_object: IssuerProviderRateRouteApi.default,
  //   v2_action: 'POST',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier un taux par aggregateurs',
  //   description: 'Éditer les informations',
  //   moduleId: 12,
  //   v1_object: IssuerProviderRateRouteApi.getOneName,
  //   v2_action: 'PUT',
  // },

  // Module Politiques d'administration
  {
    id: generateUniqueUUID(),
    name: 'Voir toutes les permissions (Admin policy)',
    description: 'Accès en lecture seule',
    moduleId: 13,
    v1_object: AdminsRouteApi.policy,
    v2_action: 'GET',
    route_name: AppRoute.ADMIN_ROLES_MANAGEMENT.name,
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: "Voir toutes les permissions d'un role (Admin policy)",
    description: 'Accès en lecture seule',
    moduleId: 13,
    v1_object: AdminsRouteApi.getPolicyName,
    v2_action: 'GET',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier les permissions pour un role',
    description: 'Gérer les permissions associées à un rôle',
    moduleId: 13,
    v1_object: AdminsRouteApi.getPolicyName,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer une permission (Admin policy)',
    description: 'Ajouter une nouvelle politique',
    moduleId: 13,
    v1_object: AdminsRouteApi.policy,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Ajout de nouvelles permissions pour un role existant',
    description: 'Ajouter de nouvelles politiques',
    moduleId: 13,
    v1_object: AdminsRouteApi.addNewPoliciesName,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier une permission (Admin policy)',
    description: 'Éditer les informations',
    moduleId: 13,
    v1_object: AdminsRouteApi.policy,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Supprimer une permission (Admin policy)',
    description: 'Supprimer définitivement',
    moduleId: 13,
    v1_object: AdminsRouteApi.getPolicyName,
    v2_action: 'DELETE',
  },

  // Module Disponibilité des services switch des aggregateurs
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir toutes les services availibility',
  //   description: 'Accès en lecture seule',
  //   moduleId: 14,
  //   v1_object: ProviderServiceAvailibilityRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.AGGREGATOR_SWITCH.name,
  //   is_default: true,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Créer un service availibility',
  //   description: 'Ajouter une nouvelle disponibilité',
  //   moduleId: 14,
  //   v1_object: ProviderServiceAvailibilityRouteApi.default,
  //   v2_action: 'POST',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier un service availibility',
  //   description: 'Éditer les informations',
  //   moduleId: 14,
  //   v1_object: ProviderServiceAvailibilityRouteApi.getOneName,
  //   v2_action: 'PUT',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Supprimer un service availibility',
  //   description: 'Supprimer définitivement',
  //   moduleId: 14,
  //   v1_object: ProviderServiceAvailibilityRouteApi.getOneName,
  //   v2_action: 'DELETE',
  // },

  // // Module Paramètres settings
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir tous les paramètres',
  //   description: 'Accès en lecture seule',
  //   moduleId: 15,
  //   v1_object: SettingsRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.SETTINGS.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Créer un paramètre',
  //   description: 'Ajouter un nouveau paramètre',
  //   moduleId: 15,
  //   v1_object: SettingsRouteApi.default,
  //   v2_action: 'POST',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier un paramètre',
  //   description: 'Éditer les informations',
  //   moduleId: 15,
  //   v1_object: SettingsRouteApi.default,
  //   v2_action: 'PUT',
  // },

  // Module Rôles
  {
    id: generateUniqueUUID(),
    name: 'Voir tous les rôles',
    description: 'Accès en lecture seule',
    moduleId: 16,
    v1_object: AdminsRouteApi.role,
    v2_action: 'GET',
    route_name: AppRoute.ADMIN_ROLES_MANAGEMENT.name,
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer un rôle',
    description: 'Ajouter un nouveau rôle',
    moduleId: 16,
    v1_object: AdminsRouteApi.role,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier un rôle',
    description: 'Éditer les informations',
    moduleId: 16,
    v1_object: AdminsRouteApi.role,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Supprimer un rôle',
    description: 'Supprimer définitivement',
    moduleId: 16,
    v1_object: AdminsRouteApi.getRoleName,
    v2_action: 'DELETE',
  },

  // Module Journaux d'opération
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir tous les journaux',
  //   description: 'Accès en lecture seule',
  //   moduleId: 17,
  //   v1_object: OperationLogRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.OPERATION_LOGS.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: "Voir les details d'un log",
  //   description: 'Accès en lecture seule',
  //   moduleId: 17,
  //   v1_object: OperationLogRouteApi.getOneName,
  //   v2_action: 'GET',
  // },

  // // Module Alertes administrateur
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir toutes les alertes',
  //   description: 'Accès en lecture seule',
  //   moduleId: 18,
  //   v1_object: AdminAlertsRouteApi.default,
  //   v2_action: 'GET',
  //   route_name: AppRoute.ADMIN_ALERTS.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier une alerte',
  //   description: 'Éditer les informations',
  //   moduleId: 18,
  //   v1_object: AdminAlertsRouteApi.getOneName,
  //   v2_action: 'PUT',
  // },

  // Module authentification
  {
    id: generateUniqueUUID(),
    name: 'Déconnexion',
    description: 'Se déconnecter du système',
    moduleId: 19,
    v1_object: AuthRouteApi.logout,
    v2_action: 'DELETE',
    is_default: true,
  },

  // Module Provider

  // {
  //   id: generateUniqueUUID(),
  //   name: 'Voir les providers',
  //   description: 'Accès en lecture seule',
  //   moduleId: 20,
  //   v1_object: ProviderRouteApi.default,
  //   v2_action: 'GET',
  //   is_default: true,
  //   route_name: AppRoute.PROVIDERS.name,
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Creer un provider',
  //   description: 'Accès en lecture seule',
  //   moduleId: 20,
  //   v1_object: ProviderRouteApi.default,
  //   v2_action: 'POST',
  // },
  // {
  //   id: generateUniqueUUID(),
  //   name: 'Modifier un provider',
  //   description: 'Accès en lecture seule',
  //   moduleId: 20,
  //   v1_object: ProviderRouteApi.getOneName,
  //   v2_action: 'PUT',
  // },

  // {
  //   id: generateUniqueUUID(),
  //   name: 'Supprimer un provider',
  //   description: 'Accès en lecture seule',
  //   moduleId: 20,
  //   v1_object: ProviderRouteApi.getOneName,
  //   v2_action: 'DELETE',
  // },
])

// Données des modules
export const modules = ref<Module[]>([
  { id: 1, name: 'Tableau de bord' },
  { id: 2, name: 'Gestion des utilisateurs' },
  { id: 3, name: 'Transactions récentes' },
  { id: 4, name: 'Notifications' },
  { id: 5, name: 'Switch des agrégrateurs' },
  { id: 6, name: 'Vérification des utilisateurs' },
  { id: 7, name: 'Cartes cadeaux' },
  { id: 8, name: 'Bénéfices' },
  // { id: 9, name: 'Administrations' },
  { id: 10, name: 'Pays' },
  // { id: 11, name: 'Aggregateurs' },
  // { id: 12, name: 'Taux des fournisseurs' },
  // { id: 13, name: "Politiques d'administration" },
  // { id: 14, name: 'Disponibilité des services' },
  // { id: 15, name: 'Paramètres' },
  // { id: 16, name: 'Rôles' },
  // { id: 17, name: "Journaux d'opération" },
  // { id: 18, name: 'Alertes administrateur' },
  // { id: 19, name: 'Authentification' },
  // { id: 20, name: 'Provider' },
])
