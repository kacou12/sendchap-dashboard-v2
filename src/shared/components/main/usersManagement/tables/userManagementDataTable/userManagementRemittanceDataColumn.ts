import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import UserManagementInfoBloc from './userManagementInfoBloc.vue'
import UserManagementDataProfilPercentageBloc from './userManagementDataProfilPercentageBloc.vue'
import type { UserRemittanceResponse } from '@/shared/types/user.types'
import UserActionDropdownBloc from '../userActionDropdownBloc.vue'
import { formatRelativeDate } from '@/shared/lib/utils'
import { calculProfilPercentage } from './userManagementDataColumn'

export const usersRemittanceDataColumn: ColumnDef<UserRemittanceResponse>[] = [
  {
    accessorKey: 'user',
    size: 500,
    header: () => h('div', { class: 'text-left text-xs' }, 'Utilisateur'),
    cell: ({ row }) => {
      const user = row.original as UserRemittanceResponse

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
    accessorKey: 'date',
    size: 500,
    header: () => h('div', { class: 'text-left text-xs' }, 'Date de création'),
    cell: ({ row }) => {
      const user = row.original as UserRemittanceResponse

      return h(
        'div',
        { class: 'text-left text-sm font-medium min-w-[150px]' },
        formatRelativeDate(new Date(user.created_at)),
      )
    },
  },
  {
    accessorKey: 'profilPercentage',
    header: () => h('div', { class: 'text-left text-xs' }, 'Profil complété'),
    cell: ({ row }) => {
      return h(
        'div',
        { class: 'text-left text-sm font-medium' },
        h(UserManagementDataProfilPercentageBloc, {
          percentage: calculProfilPercentage(row.original),
        }),
      )
    },
  },
  {
    accessorKey: 'phone',
    header: () => h('div', { class: 'text-left text-xs' }, 'Numéro'),
    cell: ({ row }) => {
      const rowOriginal = row.original as UserRemittanceResponse

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm min-w-[150px] ' },
        `${rowOriginal.phone}`,
      )
    },
  },
  {
    accessorKey: 'address',
    header: () => h('div', { class: 'text-left text-xs' }, 'Adresse'),
    cell: ({ row }) => {
      const rowOriginal = row.original as UserRemittanceResponse

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm min-w-[150px] ' },
        rowOriginal.address || 'N/A',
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
          user: rowOriginal,
        }),
      )
    },
  },
]
