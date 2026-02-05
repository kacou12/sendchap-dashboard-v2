import { UserVerificationStatusEnum } from './../../../../services/user-verification/user-verification.type'
import type { ColumnDef } from '@tanstack/vue-table'
import DropdownAction from '@/components/dropdowns/recentTransactionActionDropdown.vue'

import { h } from 'vue'
import UsersVerificationActionDropdown from './usersVerificationActionDropdown.vue'
import type { UserVerificationResponse } from '@/services/user-verification/user-verification.type'
import { formatRelativeDate } from '@/shared/lib/utils'

export interface UserType {
  id: string
  nom: string
  prenom: string
  email: string
  typePieceIdentite: string
  statusVerification: string
  dateSoumission: string
}

export const usersManagementVerificationsColumn: ColumnDef<UserVerificationResponse>[] = [
  {
    accessorKey: 'nom',
    header: () => h('div', { class: 'text-left text-xs' }, 'Nom'),
    cell: ({ row }) => {
      const userVerification = row.original
      // const name = Number.parseFloat(row.getValue('nom'))
      // const formatted = new Intl.NumberFormat('en-US', {
      //   style: 'currency',
      //   currency: 'USD',
      // }).format(amount)

      return h('div', { class: 'text-left text-sm font-medium' }, userVerification.user?.firstname)
    },
  },
  {
    accessorKey: 'prenom',
    header: () => h('div', { class: 'text-left text-xs' }, 'Prénom'),
    cell: ({ row }) => {
      const userVerification = row.original

      // const formatted = new Intl.NumberFormat('en-US', {
      //   style: 'currency',
      //   currency: 'USD',
      // }).format(amount)

      return h('div', { class: 'text-left text-sm font-medium' }, userVerification.user?.lastname)
    },
  },

  {
    accessorKey: 'email',
    header: () => h('div', { class: 'text-left text-xs' }, 'Email'),
    cell: ({ row }) => {
      const userVerification = row.original
      // const formatted = new Intl.NumberFormat('en-US', {
      //   style: 'currency',
      //   currency: 'USD',
      // }).format(amount)

      return h('div', { class: 'text-left  text-neutral-20 text-sm' }, userVerification.user?.email)
    },
  },
  {
    accessorKey: 'typePieceIdentite',
    header: () => h('div', { class: 'text-left text-xs' }, "Type de pièce d'identité"),
    cell: ({ row }) => {
      const userVerification = row.original
      // const formatted = new Intl.NumberFormat('en-US', {
      //   style: 'currency',
      //   currency: 'USD',
      // }).format(amount)

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm min-w-[200px]' },
        userVerification.document_type,
      )
    },
  },
  {
    accessorKey: 'statusVerification',
    header: () => h('div', { class: 'text-left text-xs ' }, 'Status de vérification'),
    cell: ({ row }) => {
      const userVerification = row.original
      let fullStatus = ''

      if (userVerification.status === UserVerificationStatusEnum.IN_PROGRESS) {
        fullStatus = `<div class='flex justify-left w-fit  
          border-neutral-80 border-[1px] text-center py-1 px-1 rounded-sm items-center'> 
            <span class='flex w-[6px] h-[6px] me-1 bg-yellow-500 rounded-full'></span>
            <span> En cours </span>
          </div>`
      } else if (userVerification.status === 'refused') {
        fullStatus = `
      <div class='flex justify-left w-fit  
      border-neutral-80 border-[1px] text-center py-1 px-1 rounded-sm items-center'> 
        <span class='flex w-[6px] h-[6px] me-1 bg-red-500 rounded-full'></span>
        <span> Refusé </span>
      </div>`
      } else if (userVerification.status === UserVerificationStatusEnum.VERIFIED) {
        fullStatus = `
        <div class='flex justify-left w-fit  
        border-neutral-80 border-[1px] text-center py-1 px-1 rounded-sm items-center'> 
          <span class='flex w-[6px] h-[6px] me-1 bg-green-500 rounded-full'></span>
          <span> Approuvé </span>
        </div>`
      }

      return h('div', {
        class: ' text-neutral-20 text-xs min-w-[200px]',
        innerHTML: fullStatus,
      })
    },
  },
  {
    accessorKey: 'dateSoumission',
    header: () => h('div', { class: 'text-left  text-xs' }, 'Date de soumission'),
    cell: ({ row }) => {
      const userVerification = row.original

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm' },
        formatRelativeDate(new Date(userVerification.created_at)),
      )
    },
  },
  // ACTIONS
  {
    id: 'actions',
    enableHiding: false,

    cell: ({ row }) => {
      const userVerification = row.original

      return h(
        'div',
        { class: ' text-left' },
        h(UsersVerificationActionDropdown, {
          userVerification,
        }),
      )
    },
  },
]
