import type { ColumnDef } from '@tanstack/vue-table'

import { h } from 'vue'

import { formatPrice, formatRelativeDate } from '@/shared/lib/utils'
import type { GiftCardTransactionResponse } from '@/services/giftcard/giftcard-type'
import GiftManagementDetailModal from '../giftManagementDetailModal.vue'
import GiftCardManagementTransactionBloc from './giftCardManagementTransactionBloc.vue'
import GiftCardtransactionStatusBloc from './giftCardtransactionStatusBloc.vue'
import GiftCardUserBloc from './giftCardUserBloc.vue'
import DebitNumberBloc from '../../recentTransactions/tables/debitNumberBloc.vue'
import TransactionTransferStatusBloc from '../../recentTransactions/tables/transactionTransferStatusBloc.vue'
import BeneficiaryNumberBloc from '../../recentTransactions/tables/beneficiaryNumberBloc.vue'
import TransactionPaymentStatusBloc from '../../recentTransactions/tables/transactionPaymentStatusBloc.vue'

export const giftCardManagementColumn: ColumnDef<GiftCardTransactionResponse>[] = [
  {
    accessorKey: 'giftCard',
    enableResizing: false,
    // size: 440,
    header: () => h('div', { class: 'text-left text-xs' }, 'carte'),
    cell: ({ row }) => {
      // const name = Number.parseFloat(row.getValue('nom'))
      // const formatted = new Intl.NumberFormat('en-US', {
      //   style: 'currency',
      //   currency: 'USD',
      // }).format(amount)

      const giftcardTransaction = row.original

      return h(
        'div',
        { class: 'text-left text-sm text-neutral-20 min-w-[180px]' },
        h(GiftCardManagementTransactionBloc, {
          giftCardTransaction: giftcardTransaction,
        }),
      )
    },
  },
  {
    accessorKey: 'user',
    // enableResizing: false,
    header: () => h('div', { class: 'text-left text-xs' }, 'Utilisateur'),
    cell: ({ row }) => {
      // const user: UserTransactionType = row.getValue('user')

      const giftcardTransaction = row.original

      // transaction.user

      return h(
        'div',
        { class: 'text-left min-w-[190px]' },
        h(GiftCardUserBloc, {
          giftCardTransaction: giftcardTransaction,
        }),
      )
    },
  },
  {
    accessorKey: 'debitNumber',
    // enableResizing: false,
    header: () => h('div', { class: 'text-left text-xs' }, 'Numéro debité'),
    cell: ({ row }) => {
      // const debitNumber = row.getValue('debitNumber') as string
      const giftcardTransaction = row.original

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm  flex items-center ' },
        h(DebitNumberBloc, {
          transaction: giftcardTransaction,
        }),
      )
    },
  },
  {
    accessorKey: 'paymentStatus',
    // enableResizing: false,
    header: () => h('div', { class: 'text-left text-xs ' }, 'Statut de prélèvement'),
    cell: ({ row }) => {
      // const samplingStatus: SamplingStatusEnum = row.getValue('samplingStatus')
      const giftcardTransaction: GiftCardTransactionResponse = row.original

      return h(
        'div',
        {
          class: ' text-neutral-20 text-xs min-w-[150px] flex items-center',
        },
        h(TransactionPaymentStatusBloc, {
          transaction: giftcardTransaction,
        }),
      )
    },
  },
  {
    accessorKey: 'date',
    enableResizing: false,
    header: () => h('div', { class: 'text-left text-xs' }, 'Date et heure'),
    cell: ({ row }) => {
      const giftcardTransaction = row.original

      return h(
        'div',
        { class: 'text-left  text-neutral-20 text-sm min-w-[150px]' },
        formatRelativeDate(new Date(giftcardTransaction.created_at)),
      )
    },
  },

  {
    accessorKey: 'amount',
    enableResizing: false,
    header: () => h('div', { class: 'text-left text-xs' }, 'Montant'),
    cell: ({ row }) => {
      const giftcardTransaction = row.original

      return h(
        'div',
        { class: 'text-left text-sm font-medium min-w-[150px]' },
        `${formatPrice(giftcardTransaction.amount)} `,
      )
    },
  },
  {
    accessorKey: 'transferStatus',
    // enableResizing: false,
    header: () => h('div', { class: 'text-left text-xs ' }, 'Statut de transfert'),
    cell: ({ row }) => {
      const giftcardTransaction = row.original
      return h(
        'div',
        {
          class: ' text-neutral-20 text-xs min-w-[150px] flex items-center',
        },
        h(TransactionTransferStatusBloc, {
          transaction: giftcardTransaction,
        }),
      )
    },
  },
  // {
  //   accessorKey: 'beneficiaryPhone',
  //   enableResizing: false,
  //   header: () => h('div', { class: 'text-left text-xs ' }, 'Bénéficiaire'),
  //   cell: ({ row }) => {
  //     const giftcardTransaction = row.original

  //     return h(
  //       'div',
  //       {
  //         class: 'text-neutral-20 text-xs   flex items-center',
  //       },
  //       h(BeneficiaryNumberBloc, {
  //         transaction: giftcardTransaction,
  //       }),
  //     )
  //   },
  // },

  {
    accessorKey: 'transactionStatus',
    enableResizing: false,

    header: () => h('div', { class: 'text-left text-xs ' }, 'Statut'),
    cell: ({ row }) => {
      const giftcardTransaction = row.original

      return h(
        'div',
        {
          class: ' text-neutral-20 text-xs',
        },
        h(GiftCardtransactionStatusBloc, {
          GiftCardTransaction: giftcardTransaction,
        }),
      )
    },
  },
  // ACTIONS
  {
    id: 'actions',
    enableHiding: false,
    size: 50,
    cell: ({ row }) => {
      const rowOriginal = row.original

      const giftcardTransaction = row.original

      return h(
        'div',
        { class: 'text-left' },
        h(GiftManagementDetailModal, {
          giftCardTransaction: giftcardTransaction,
        }),
      )
    },
  },
]
