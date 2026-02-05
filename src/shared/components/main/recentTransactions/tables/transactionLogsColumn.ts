// transactionLogsColumns.ts
import { formatRelativeDate } from '@/shared/lib/utils'
import type { TransactionLogDetailsWeb } from '@/types/transaction.types'
import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import TransactionLogActionBloc from './TransactionLogActionBloc.vue'

export const transactionLogsColumns: ColumnDef<TransactionLogDetailsWeb>[] = [
  {
    accessorKey: 'user',
    header: () => h('div', { class: 'text-left text-xs font-semibold' }, 'Utilisateur'),
    cell: ({ row }) => {
      const log: TransactionLogDetailsWeb = row.original
      const initials = `${log.user.firstname.charAt(0)}${log.user.lastname.charAt(0)}`

      return h(
        'div',
        { class: 'flex items-center gap-3 max-w-[170px]' },
        h(
          'div',
          { class: 'font-medium text-gray-900 text-sm truncate' },
          `${log.user.firstname} ${log.user.lastname} ${log.user.lastname} ${log.user.lastname}`,
        ),
      )
    },
  },
  {
    accessorKey: 'action',
    header: () => h('div', { class: 'text-center text-xs font-semibold w-[140px]' }, 'Action'),
    cell: ({ row }) => {
      const log: TransactionLogDetailsWeb = row.original

      return h(
        'div',
        { class: 'flex justify-center w-[140px]' },
        h(TransactionLogActionBloc, {
          action: log.action,
        }),
      )
    },
  },
  {
    accessorKey: 'created_at',
    header: () => h('div', { class: 'text-center text-xs font-semibold w-[140px]' }, 'Date'),
    cell: ({ row }) => {
      const log: TransactionLogDetailsWeb = row.original

      return h(
        'div',
        { class: 'text-center text-sm text-gray-500 w-[140px]' },
        formatRelativeDate(new Date(log.created_at)),
      )
    },
  },
  //   {
  //     accessorKey: 'status',
  //     header: () => h('div', { class: 'text-xs font-semibold' }, 'Statut'),
  //     cell: ({ row }) => {
  //       const log: TransactionLogDetailsWeb = row.original

  //       return h(TransactionLogStatusBloc, {
  //         status: log.status ?? 'Pending',
  //       })
  //     },
  //   },
]
