import type { ColumnDef } from '@tanstack/vue-table'
import DropdownAction from '@/components/dropdowns/recentTransactionActionDropdown.vue'

import { h } from 'vue'
import UserManagementDataBloc from './userManagementDataBloc.vue'
import UserManagementDataProfilPercentageBloc from './userManagementDataProfilPercentageBloc.vue'
import UserManagementInfoBloc from './userManagementInfoBloc.vue'
import {
  VerificationStatusEnum,
  type FullUserResponse,
  type UserResponse,
} from '@/services/users/user-type'
import UserActionDropdownBloc from '../userActionDropdownBloc.vue'
import { formatRelativeDate } from '@/shared/lib/utils'

export const calculProfilPercentage = (user: UserResponse | FullUserResponse) => {
  if (
    user.firstname &&
    user.lastname &&
    user.phone &&
    user.verification_status == VerificationStatusEnum.UNVERIFIED
  ) {
    return 50
  } else if (
    !user.firstname ||
    !user.lastname ||
    !user.phone ||
    user.verification_status == VerificationStatusEnum.UNVERIFIED
  ) {
    return 0
  } else {
    return 100
  }
}

export const usersManagemenDataColumn: ColumnDef<UserResponse>[] = [
  {
    accessorKey: 'user',
    size: 500,
    header: () => h('div', { class: 'text-left text-xs' }, 'Utilisateur'),
    cell: ({ row }) => {
      const user = row.original as UserResponse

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
      const user = row.original as UserResponse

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
      // const profilPercentage = row.getValue('profilPercentage') as number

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
      const rowOriginal = row.original as UserResponse
      // const user = row.getValue('user') as {
      //   name: string
      //   phone: string
      // }

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm min-w-[150px] ' },
        `${rowOriginal.phone}`,
      )
    },
  },
  // {
  //   accessorKey: 'totalTransaction',
  //   // size: 116,
  //   header: () => h('div', { class: 'text-left text-xs' }, 'Total Transaction'),
  //   cell: ({ row }) => {
  //     // const TotalTransaction = row.getValue('totalTransaction') as number
  //     const TotalTransaction = 10

  //     return h('div', { class: 'text-left  text-neutral-20 text-sm' }, TotalTransaction)
  //   },
  // },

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
        // h(UserManagementDataBloc, {
        h(UserActionDropdownBloc, {
          user: rowOriginal,
        }),
      )
    },
  },
]
