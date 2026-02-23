import UserManagementInfoBloc from '@/shared/components/main/usersManagement/tables/userManagementDataTable/userManagementInfoBloc.vue'
import KycStatusBloc from '@/shared/components/v2/kycStatusBloc.vue'
import UserStatusBloc from '@/shared/components/v2/userStatusBloc.vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { UserRemittanceResponse } from '../../services/user-type'
import EuropeCountryBloc from './europeCountryBloc.vue'
import UserActionDropdownBloc from './userActionDropdownBloc.vue'

const formatVolume = (amount: number) => {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' EUR'
}

const formatDate = (dateStr?: string) => {
  if (!dateStr) return 'N/A'
  return dateStr.split('T')[0]
}

const statusConfig = (active: boolean) => {
  if (active) {
    return 'Enabled'
  }
  return 'Disabled'
}

// const kycConfig = (status: string) => {
//   switch (status) {
//     case 'verified':
//       return { label: 'Vérifié', bg: 'bg-success-90', text: 'text-success-500', icon: '✓' }
//     case 'in_progress':
//       return { label: 'En cours', bg: 'bg-warning-90', text: 'text-warning-500', icon: '◔' }
//     case 'pending':
//     default:
//       return { label: 'En attente', bg: 'bg-neutral-90', text: 'text-neutral-40', icon: '○' }
//   }
// }

export const usersRemittanceDataColumn: ColumnDef<UserRemittanceResponse>[] = [
  {
    accessorKey: 'user',
    header: () => h('div', { class: 'text-left text-xs' }, 'Utilisateur'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        { class: 'text-left text-sm font-medium min-w-[150px]' },
        h(UserManagementInfoBloc, {
          user,
        }),
      )
    },
  },
  {
    accessorKey: 'country',
    header: () => h('div', { class: 'text-center text-xs' }, 'Pays'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        { class: 'text-center min-w-[120px]' },
        h(EuropeCountryBloc, {
          country: user.country,
        }),
      )
    },
  },
  {
    accessorKey: 'active',
    header: () => h('div', { class: 'text-center text-xs' }, 'Statut'),
    cell: ({ row }) => {
      const user = row.original
      const config = statusConfig(user.active)

      return h(
        'div',
        {
          class: ' text-neutral-20 text-xs  min-w-[80px]',
        },
        h(UserStatusBloc, {
          status: config,
        }),
      )
    },
  },
  {
    accessorKey: 'kyc_status',
    header: () => h('div', { class: 'text-center text-xs' }, 'KYC'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        {
          class: ' text-neutral-20 text-xs  min-w-[80px]',
        },
        h(KycStatusBloc, {
          status: user.kyc_status,
        }),
      )
    },
  },
  {
    accessorKey: 'total_volume',
    header: () => h('div', { class: 'text-right text-xs' }, 'Volume envoyé'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        { class: 'text-right text-sm font-medium min-w-[100px]' },
        formatVolume(user.total_volume),
      )
    },
  },
  {
    accessorKey: 'transaction_count',
    header: () => h('div', { class: 'text-center text-xs' }, 'Transactions'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        { class: 'text-center text-sm text-neutral-20 min-w-[80px]' },
        `${user.transaction_count}`,
      )
    },
  },
  {
    accessorKey: 'last_login',
    header: () => h('div', { class: 'text-left text-xs' }, 'Dernière activité'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        { class: 'text-left text-sm text-neutral-20 min-w-[100px]' },
        formatDate(user.last_login),
      )
    },
  },

  // ACTIONS
  {
    id: 'actions',
    enableHiding: false,
    size: 116,
    cell: ({ row }) => {
      const rowOriginal = row.original

      return h(
        'div',
        { class: ' text-left flex justify-end' },
        h(UserActionDropdownBloc, {
          user: rowOriginal as any,
        }),
      )
    },
  },
]
