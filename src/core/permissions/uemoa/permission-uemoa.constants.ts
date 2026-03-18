import { ref } from 'vue'
import { v4 as uuidv4 } from 'uuid'
import type { Module, Permission } from '../permission.type'

import { AuthRouteApi } from '@/features/auth/services/auth-constants'
import { DashboardRouteApi } from '@/features/dashboard/services/dashboard-constants'
import { UserRouteApi } from '@/features/usersManagement/services/user-constants'
import { TransactionRoutesApi } from '@/features/transactions/services/transaction-constants'
import { OverviewUemoaRouteApi } from '@/features/overviewUemoa/services/overview-uemoa-constants'
import { RepartitionUemoaRouteApi } from '@/features/repartitionUemoa/services/repartition-uemoa-constants'
import { ReportsUemoaRouteApi } from '@/features/reportsUemoa/services/reports-uemoa-constants'
import { WalletUemoaRouteApi } from '@/features/walletUemoa/services/wallet-uemoa-constants'
import { NotificationsUemoaRouteApi } from '@/features/notificationsUemoa/services/notifications-uemoa-constants'
import { SwitchAggregatorsRouteApi } from '@/features/switchAggregators/services/switch-aggregators-constants'
import { CorridorsRouteApi } from '@/features/corridors/services/corridors-constants'
import { AggregatorRatesRouteApi } from '@/features/aggregatorRates/services/aggregator-rates-constants'
import { ConformityRouteApi } from '@/features/conformity/services/conformity-constants'
import { CountriesRouteApi } from '@/features/countries/services/countries-constants'
import { HorsUemoaRouteApi } from '@/features/horsUemoa/services/hors-uemoa-constants'
import { ExportRoutesApi } from '@/features/export/services/export-constants'
import { AdminsRouteApi } from '@/features/admins/services/admins-constants'
import { SettingsUemoaRouteApi } from '@/features/settingsUemoa/services/settings-uemoa-constants'

// ─── UUID tracker ─────────────────────────────────────────────────────────────

const usedUemoaIds = new Set<string>()

function generateUniqueUUID(): string {
  let uuid = uuidv4()
  while (usedUemoaIds.has(uuid)) {
    uuid = uuidv4()
  }
  usedUemoaIds.add(uuid)
  return uuid
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const getUeomaPermissionInfo = (payload: { v1: string; v2: string }): Permission => {
  const findingPerm = permissionsUemoa.value.find(
    (p) => p.v1_object === payload.v1 && p.v2_action === payload.v2,
  )
  return (
    findingPerm ??
    ({
      id: '',
      name: `${payload.v1} - ${payload.v2}`,
      description: '',
      moduleId: 0,
      v1_object: payload.v1,
      v2_action: payload.v2,
    } as Permission)
  )
}

export const getUemoaIdPermission = (payload: { v1: string; v2: string }): string | undefined => {
  return permissionsUemoa.value.find(
    (p) => p.v1_object === payload.v1 && p.v2_action === payload.v2,
  )?.id
}

// ─── Permissions catalogue ────────────────────────────────────────────────────

export const permissionsUemoa = ref<Permission[]>([

  // ── Module 1 : Tableau de bord ──────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir le tableau de bord',
    description: 'Accès aux statistiques générales',
    moduleId: 1,
    v1_object: DashboardRouteApi.default,
    v2_action: 'GET',
    route_name: 'dashboard',
  },
  {
    id: generateUniqueUUID(),
    name: 'Voir les statistiques de remittance',
    description: 'Accès aux données de remittance',
    moduleId: 1,
    v1_object: DashboardRouteApi.remittance,
    v2_action: 'GET',
  },

  // ── Module 2 : Gestion des utilisateurs ────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Rechercher les utilisateurs',
    description: 'Lister et filtrer les utilisateurs',
    moduleId: 2,
    v1_object: UserRouteApi.search,
    v2_action: 'POST',
    route_name: 'users-management',
  },
  {
    id: generateUniqueUUID(),
    name: "Voir les détails d'un utilisateur",
    description: 'Accès au profil complet',
    moduleId: 2,
    v1_object: UserRouteApi.getOneName,
    v2_action: 'GET',
    route_name: 'users-management-user',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: "Voir les stats d'un utilisateur",
    description: "Statistiques d'activité de l'utilisateur",
    moduleId: 2,
    v1_object: UserRouteApi.getStats,
    v2_action: 'GET',
  },
  {
    id: generateUniqueUUID(),
    name: "Bloquer / débloquer ou modifier un utilisateur",
    description: "Modifier le statut ou les informations d'un utilisateur",
    moduleId: 2,
    v1_object: UserRouteApi.getOneName,
    v2_action: 'PUT',
  },

  // ── Module 3 : Transactions ─────────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir et filtrer les transactions',
    description: 'Accès au flux des transactions et à la recherche',
    moduleId: 3,
    v1_object: TransactionRoutesApi.filter,
    v2_action: 'POST',
    route_name: 'transactions',
  },
  {
    id: generateUniqueUUID(),
    name: 'Valider / rejeter une transaction',
    description: "Modifier le statut d'une transaction",
    moduleId: 3,
    v1_object: TransactionRoutesApi.updateStatusName,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Relancer une transaction',
    description: "Relancer une transaction en cas d'échec",
    moduleId: 3,
    v1_object: TransactionRoutesApi.relaunchTransactionName,
    v2_action: 'POST',
  },

  // ── Module 4 : Vue d'ensemble UEMOA ────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: "Voir l'aperçu UEMOA",
    description: "Vue globale des indicateurs UEMOA",
    moduleId: 4,
    v1_object: OverviewUemoaRouteApi.default,
    v2_action: 'GET',
    route_name: 'overview-uemoa',
  },
  // ── Module 5 : Répartition UEMOA ───────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir la répartition UEMOA',
    description: 'Distribution des volumes et opérateurs',
    moduleId: 5,
    v1_object: RepartitionUemoaRouteApi.default,
    v2_action: 'GET',
    route_name: 'repartition-uemoa',
  },

  // ── Module 6 : Rapports UEMOA ─────────────��─────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les rapports UEMOA',
    description: 'Accès aux rapports mensuels et périodiques',
    moduleId: 6,
    v1_object: ReportsUemoaRouteApi.default,
    v2_action: 'GET',
    route_name: 'reports-uemoa',
  },

  // ── Module 7 : Portefeuilles UEMOA ─────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les portefeuilles UEMOA',
    description: 'Suivi des soldes et statuts des portefeuilles',
    moduleId: 7,
    v1_object: WalletUemoaRouteApi.default,
    v2_action: 'GET',
    route_name: 'wallet-uemoa',
  },
  {
    id: generateUniqueUUID(),
    name: 'Déposer des fonds',
    description: "Créditer le portefeuille d'un pays",
    moduleId: 7,
    v1_object: '/admin/api/v1/wallet/uemoa/deposit',
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Retirer des fonds',
    description: "Débiter le portefeuille d'un pays",
    moduleId: 7,
    v1_object: '/admin/api/v1/wallet/uemoa/withdraw',
    v2_action: 'POST',
  },

  // ── Module 8 : Notifications UEMOA ─────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les notifications UEMOA',
    description: 'Accès aux alertes et notifications',
    moduleId: 8,
    v1_object: NotificationsUemoaRouteApi.default,
    v2_action: 'GET',
    route_name: 'notifications-uemoa',
  },
  // ── Module 9 : Switch Agrégateurs ──────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir la configuration du switch',
    description: 'Consulter la disponibilité des agrégateurs par pays',
    moduleId: 9,
    v1_object: SwitchAggregatorsRouteApi.default,
    v2_action: 'GET',
    route_name: 'aggregator-switch',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier la configuration du switch',
    description: "Activer / désactiver un agrégateur pour un pays",
    moduleId: 9,
    v1_object: '/admin/api/v1/aggregator-switch/*',
    v2_action: 'PUT',
  },

  // ── Module 10 : Corridors ───────────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les corridors',
    description: 'Consulter les corridors locaux, UEMOA et externes',
    moduleId: 10,
    v1_object: CorridorsRouteApi.local,
    v2_action: 'GET',
    route_name: 'corridors',
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer un corridor',
    description: 'Ajouter un nouveau corridor (local, UEMOA ou externe)',
    moduleId: 10,
    v1_object: CorridorsRouteApi.local,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier un corridor',
    description: 'Éditer la configuration d\'un corridor (local, UEMOA ou externe)',
    moduleId: 10,
    v1_object: '/admin/api/v1/corridor/*/*',
    v2_action: 'PUT',
  },

  // ── Module 11 : Taux Agrégateurs ───────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir et filtrer les taux agrégateurs',
    description: 'Rechercher les taux par agrégateur et opérateur',
    moduleId: 11,
    v1_object: AggregatorRatesRouteApi.aggregators,
    v2_action: 'POST',
    route_name: 'aggregator-rates',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier un taux agrégateur',
    description: "Éditer le taux d'un agrégateur pour un opérateur donné",
    moduleId: 11,
    v1_object: '/admin/api/v1/aggregator/rates/*/operator/*',
    v2_action: 'PUT',
  },

  // ── Module 12 : Conformité (KYC / AML) ─────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les vérifications KYC',
    description: 'Accès aux dossiers de vérification d\'identité',
    moduleId: 12,
    v1_object: ConformityRouteApi.kyc,
    v2_action: 'GET',
    route_name: 'conformity',
  },
  {
    id: generateUniqueUUID(),
    name: 'Voir les dossiers AML',
    description: 'Accès aux dossiers anti-blanchiment',
    moduleId: 12,
    v1_object: ConformityRouteApi.aml,
    v2_action: 'GET',
  },
  {
    id: generateUniqueUUID(),
    name: 'Mettre à jour un dossier AML',
    description: 'Modifier le statut d\'un dossier anti-blanchiment',
    moduleId: 12,
    v1_object: '/admin/api/v1/conformity/aml/*',
    v2_action: 'PUT',
  },

  // ── Module 13 : Pays ────────────────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir tous les pays',
    description: 'Accès à la liste des pays configurés',
    moduleId: 13,
    v1_object: CountriesRouteApi.default,
    v2_action: 'GET',
    route_name: 'countries',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer un pays',
    description: 'Ajouter un nouveau pays au système',
    moduleId: 13,
    v1_object: CountriesRouteApi.default,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier un pays',
    description: "Mettre à jour les informations d'un pays",
    moduleId: 13,
    v1_object: CountriesRouteApi.getOneName,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Supprimer un pays',
    description: 'Retirer un pays du système',
    moduleId: 13,
    v1_object: CountriesRouteApi.getOneName,
    v2_action: 'DELETE',
  },

  // ── Module 14 : Hors UEMOA ─────────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les destinations Hors UEMOA',
    description: 'Consulter les destinations en dehors de la zone UEMOA',
    moduleId: 14,
    v1_object: HorsUemoaRouteApi.destinations,
    v2_action: 'GET',
    route_name: 'hors-uemoa',
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer une destination Hors UEMOA',
    description: 'Ajouter une nouvelle destination hors zone',
    moduleId: 14,
    v1_object: HorsUemoaRouteApi.destinationCreate,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier une destination Hors UEMOA',
    description: 'Éditer une destination existante',
    moduleId: 14,
    v1_object: '/admin/api/v1/hors-uemoa/destinations/*',
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Supprimer une destination Hors UEMOA',
    description: 'Retirer une destination du système',
    moduleId: 14,
    v1_object: '/admin/api/v1/hors-uemoa/destinations/*',
    v2_action: 'DELETE',
  },

  // ── Module 15 : Export ──────────────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les exports',
    description: 'Accès à la liste des fichiers exportés',
    moduleId: 15,
    v1_object: ExportRoutesApi.default,
    v2_action: 'GET',
    route_name: 'export',
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer un export',
    description: 'Générer un nouveau fichier d\'export',
    moduleId: 15,
    v1_object: ExportRoutesApi.default,
    v2_action: 'POST',
  },
  // ── Module 16 : Administration ─────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les administrateurs',
    description: 'Accès à la liste des comptes administrateurs',
    moduleId: 16,
    v1_object: AdminsRouteApi.adminsFilter,
    v2_action: 'GET',
    route_name: 'administration',
  },
  {
    id: generateUniqueUUID(),
    name: "Voir les détails d'un administrateur",
    description: 'Accès au profil complet d\'un administrateur',
    moduleId: 16,
    v1_object: AdminsRouteApi.getOneName,
    v2_action: 'GET',
    route_name: 'administration-user',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer un administrateur',
    description: 'Ajouter un nouveau compte administrateur',
    moduleId: 16,
    v1_object: AdminsRouteApi.default,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier un administrateur',
    description: "Mettre à jour les informations d'un administrateur",
    moduleId: 16,
    v1_object: AdminsRouteApi.getOneName,
    v2_action: 'PUT',
  },

  // ── Module 17 : Rôles ──────────────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir tous les rôles',
    description: 'Accès à la liste des rôles disponibles',
    moduleId: 17,
    v1_object: AdminsRouteApi.role,
    v2_action: 'GET',
    route_name: 'admin-roles-managment',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer un rôle',
    description: 'Ajouter un nouveau rôle dans le système',
    moduleId: 17,
    v1_object: AdminsRouteApi.role,
    v2_action: 'POST',
    route_name: 'admin-add-role',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier un rôle',
    description: 'Éditer le nom ou la description d\'un rôle',
    moduleId: 17,
    v1_object: AdminsRouteApi.getRoleName,
    v2_action: 'PUT',
    route_name: 'admin-update-role',
  },
  {
    id: generateUniqueUUID(),
    name: 'Supprimer un rôle',
    description: 'Retirer définitivement un rôle du système',
    moduleId: 17,
    v1_object: AdminsRouteApi.getRoleName,
    v2_action: 'DELETE',
  },

  // ── Module 18 : Politiques d'accès ─────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir toutes les politiques',
    description: 'Accès à la liste des politiques d\'accès',
    moduleId: 18,
    v1_object: AdminsRouteApi.policy,
    v2_action: 'GET',
    route_name: 'admin-roles-managment',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: "Voir les permissions d'un rôle",
    description: "Consulter les permissions assignées à un rôle",
    moduleId: 18,
    v1_object: AdminsRouteApi.getPolicyName,
    v2_action: 'GET',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: "Modifier les permissions d'un rôle",
    description: "Mettre à jour l'ensemble des permissions d'un rôle",
    moduleId: 18,
    v1_object: AdminsRouteApi.getPolicyName,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Créer une politique',
    description: 'Ajouter une nouvelle politique d\'accès',
    moduleId: 18,
    v1_object: AdminsRouteApi.policy,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Ajouter des permissions à un rôle',
    description: 'Étendre les permissions d\'un rôle existant',
    moduleId: 18,
    v1_object: AdminsRouteApi.addNewPoliciesName,
    v2_action: 'POST',
  },
  {
    id: generateUniqueUUID(),
    name: 'Supprimer une permission d\'un rôle',
    description: 'Retirer une permission spécifique d\'un rôle',
    moduleId: 18,
    v1_object: AdminsRouteApi.getPolicyName,
    v2_action: 'DELETE',
  },

  // ── Module 19 : Paramètres UEMOA ───────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Voir les paramètres UEMOA',
    description: 'Accès à la page de configuration UEMOA',
    moduleId: 19,
    v1_object: SettingsUemoaRouteApi.default,
    v2_action: 'GET',
    route_name: 'settings-uemoa',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier le profil administrateur',
    description: 'Mettre à jour les informations du profil',
    moduleId: 19,
    v1_object: SettingsUemoaRouteApi.profile,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier les paramètres de sécurité',
    description: 'Configurer le 2FA, les sessions et les restrictions IP',
    moduleId: 19,
    v1_object: SettingsUemoaRouteApi.security,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier les préférences de notifications',
    description: 'Activer ou désactiver les alertes et rapports',
    moduleId: 19,
    v1_object: SettingsUemoaRouteApi.notifications,
    v2_action: 'PUT',
  },
  {
    id: generateUniqueUUID(),
    name: 'Modifier les paramètres de région',
    description: 'Configurer la devise, la langue et le fuseau horaire',
    moduleId: 19,
    v1_object: SettingsUemoaRouteApi.region,
    v2_action: 'PUT',
  },

  // ── Module 20 : Authentification ───────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Déconnexion',
    description: 'Se déconnecter du système',
    moduleId: 20,
    v1_object: AuthRouteApi.logout,
    v2_action: 'DELETE',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Rafraîchir le token',
    description: "Renouveler le token d'authentification",
    moduleId: 20,
    v1_object: AuthRouteApi.refreshToken,
    v2_action: 'POST',
    is_default: true,
  },

  // ── Module 21 : API Mobile ─────────────────────────────────────────────────
  {
    id: generateUniqueUUID(),
    name: 'Lecture API Mobile',
    description: 'Accès en lecture à l\'API mobile',
    moduleId: 21,
    v1_object: '/client/api/v1/*',
    v2_action: 'GET',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Création API Mobile',
    description: 'Accès en création via l\'API mobile',
    moduleId: 21,
    v1_object: '/client/api/v1/*',
    v2_action: 'POST',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Modification API Mobile',
    description: "Accès en modification via l'API mobile",
    moduleId: 21,
    v1_object: '/client/api/v1/*',
    v2_action: 'PUT',
    is_default: true,
  },
  {
    id: generateUniqueUUID(),
    name: 'Suppression API Mobile',
    description: "Accès en suppression via l'API mobile",
    moduleId: 21,
    v1_object: '/client/api/v1/*',
    v2_action: 'DELETE',
    is_default: true,
  },
])

// ─── Modules catalogue ────────────────────────────────────────────────────────

export const modulesUemoa = ref<Module[]>([
  { id: 1, name: 'Tableau de bord' },
  { id: 2, name: 'Gestion des utilisateurs' },
  { id: 3, name: 'Transactions' },
  { id: 4, name: "Vue d'ensemble UEMOA" },
  { id: 5, name: 'Répartition UEMOA' },
  { id: 6, name: 'Rapports UEMOA' },
  { id: 7, name: 'Portefeuilles UEMOA' },
  { id: 8, name: 'Notifications UEMOA' },
  { id: 9, name: 'Switch Agrégateurs' },
  { id: 10, name: 'Corridors' },
  { id: 11, name: 'Taux Agrégateurs' },
  { id: 12, name: 'Conformité (KYC/AML)' },
  { id: 13, name: 'Pays' },
  { id: 14, name: 'Hors UEMOA' },
  { id: 15, name: 'Export' },
  { id: 16, name: 'Administration' },
  { id: 17, name: 'Rôles' },
  { id: 18, name: "Politiques d'accès" },
  { id: 19, name: 'Paramètres UEMOA' },
  { id: 20, name: 'Authentification' },
  { id: 21, name: 'API Mobile' },
])
