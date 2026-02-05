import type { ColumnDef } from '@tanstack/vue-table'
import DropdownAction from '@/components/dropdowns/recentTransactionActionDropdown.vue'

import { h } from 'vue'
import UserManagementDataBloc from './userManagementDataBloc.vue'
import UserManagementDataProfilPercentageBloc from './userManagementDataProfilPercentageBloc.vue'
import UserManagementInfoBloc from './userManagementInfoBloc.vue'

export interface UserDataType {
  id: string
  user: {
    name: string
    phone: string
  }
  profilPercentage: string
  phone: string
  totalTransaction: number
}

export const usersManagmentsData: UserDataType[] = [
  {
    id: '1',
    user: {
      name: 'Nom1 Prénom1',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 45,
  },
  {
    id: '2',
    user: {
      name: 'Nom2 Prénom2',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 25,
  },
  {
    id: '3',
    user: {
      name: 'Nom3 Prrenom3',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 10,
  },
  {
    id: '4',
    user: {
      name: 'Nom4 Prénom4',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 80,
  },
  {
    id: '5',
    user: {
      name: 'Nom5 Prrenom5',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 60,
  },
  {
    id: '6',
    user: {
      name: 'Nom6 Prrenom6',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 55,
  },
  {
    id: '7',
    user: {
      name: 'Nom7 Prrenom7',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 5,
  },
  {
    id: '8',
    user: {
      name: 'Nom8 Prrenom8',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 15,
  },
  {
    id: '9',
    user: {
      name: 'Nom9 Prrenom9',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 35,
  },
  {
    id: '10',
    user: {
      name: 'Nom10 Prrenom10',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 75,
  },
  {
    id: '11',
    user: {
      name: 'Nom11 Prrenom11',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 95,
  },
  {
    id: '12',
    user: {
      name: 'Nom12 Prrenom12',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 55,
  },
  {
    id: '13',
    user: {
      name: 'Nom13 Prrenom13',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 15,
  },
  {
    id: '14',
    user: {
      name: 'Nom14 Prrenom14',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 35,
  },
  {
    id: '15',
    user: {
      name: 'Nom15 Prrenom15',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 45,
  },
  {
    id: '16',
    user: {
      name: 'Nom16 Prrenom16',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 85,
  },
  {
    id: '17',
    user: {
      name: 'Nom17 Prrenom17',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 15,
  },
  {
    id: '18',
    user: {
      name: 'Nom18 Prrenom18',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 45,
  },
  {
    id: '19',
    user: {
      name: 'Nom19 Prrenom19',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 55,
  },
  {
    id: '20',
    user: {
      name: 'Nom20 Prrenom20',
      phone: '+225 00 00 00 00',
    },
    profilPercentage: '100%',
    phone: '+225 00 00 00 00',
    totalTransaction: 75,
  },
]

export const usersManagemenDataColumn: ColumnDef<UserDataType>[] = [
  {
    accessorKey: 'user',
    size: 500,
    header: () => h('div', { class: 'text-left text-xs' }, 'Utilisateur'),
    cell: ({ row }) => {
      const user = row.getValue('user') as UserDataType

      return h(
        'div',
        { class: 'text-left text-sm font-medium min-w-[150px]' },
        h(UserManagementInfoBloc),
      )
    },
  },
  {
    accessorKey: 'profilPercentage',
    header: () => h('div', { class: 'text-left text-xs' }, 'Profil complété'),
    cell: ({ row }) => {
      const profilPercentage = row.getValue('profilPercentage') as number
      // const formatted = new Intl.NumberFormat('en-US', {
      //   style: 'currency',
      //   currency: 'USD',
      // }).format(amount)

      return h(
        'div',
        { class: 'text-left text-sm font-medium' },
        h(UserManagementDataProfilPercentageBloc, {
          percentage: 50,
        }),
      )
    },
  },

  {
    accessorKey: 'phone',
    header: () => h('div', { class: 'text-left text-xs' }, 'Numéro'),
    cell: ({ row }) => {
      const user = row.getValue('user') as {
        name: string
        phone: string
      }

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm min-w-[150px] ' },
        `${user.phone}`,
      )
    },
  },
  {
    accessorKey: 'totalTransaction',
    // size: 116,
    header: () => h('div', { class: 'text-left text-xs' }, 'Total Transaction'),
    cell: ({ row }) => {
      const TotalTransaction = row.getValue('totalTransaction') as number

      return h('div', { class: 'text-left  text-neutral-20 text-sm' }, TotalTransaction)
    },
  },

  // ACTIONS
  {
    id: 'actions',
    enableHiding: false,
    size: 116,
    cell: ({ row }) => {
      const payment = row.original

      return h(
        'div',
        { class: ' text-left flex justify-end' },
        h(UserManagementDataBloc, {
          id: '1',
        }),
      )
    },
  },
]
