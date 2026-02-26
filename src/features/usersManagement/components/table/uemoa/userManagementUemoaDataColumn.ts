import KycStatusBloc from '@/shared/components/v2/kycStatusBloc.vue'
import UserStatusBloc from '@/shared/components/v2/userStatusBloc.vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { UserUemoaResponse } from '../../../services/uemoa/user-uemoa-type'
import UemoaCountryBloc from './uemoaCountryBloc.vue'
import UserActionDropdownBloc from '../userActionDropdownBloc.vue'
import UserManagementInfoBloc from '../../userManagementInfoBloc.vue'

const formatVolume = (amount: number) => {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' XOF'
}

const formatDate = (dateStr?: string) => {
  if (!dateStr) return 'N/A'
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const statusConfig = (active: boolean) => {
  if (active) {
    return 'Enabled'
  }
  return 'Disabled'
}

export const usersUemoaDataColumn: ColumnDef<UserUemoaResponse>[] = [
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
        { class: 'text-center min-w-[80px]' },
        h(UemoaCountryBloc, {
          country: user.country,
        }),
      )
    },
  },
  {
    accessorKey: 'created_at',
    header: () => h('div', { class: 'text-left text-xs' }, 'Date inscription'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        { class: 'text-left text-sm text-neutral-20 min-w-[110px]' },
        formatDate(user.created_at),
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
          class: 'text-neutral-20 text-xs min-w-[80px]',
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
          class: 'text-neutral-20 text-xs min-w-[80px]',
        },
        h(KycStatusBloc, {
          status: user.kyc_status,
        }),
      )
    },
  },
  {
    accessorKey: 'total_volume',
    header: () => h('div', { class: 'text-right text-xs' }, 'Volume (XOF)'),
    cell: ({ row }) => {
      const user = row.original

      return h(
        'div',
        { class: 'text-right text-sm font-medium min-w-[120px]' },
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

  // ACTIONS
  {
    id: 'actions',
    enableHiding: false,
    size: 116,
    cell: ({ row }) => {
      const rowOriginal = row.original

      return h(
        'div',
        { class: 'text-left flex justify-end' },
        h(UserActionDropdownBloc, {
          user: rowOriginal as any,
        }),
      )
    },
  },
]
