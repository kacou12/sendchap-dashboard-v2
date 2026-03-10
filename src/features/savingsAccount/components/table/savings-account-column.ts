import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { SavingsAccountClient } from '../../services/savings-account-type'
import SavingsClientInfoBloc from './SavingsClientInfoBloc.vue'
import SavingsTypeBloc from './SavingsTypeBloc.vue'
import SavingsProgressionBloc from './SavingsProgressionBloc.vue'
import SavingsStatusBloc from './SavingsStatusBloc.vue'
import SavingsActionsBloc from './SavingsActionsBloc.vue'

const formatAmount = (amount: number) =>
  new Intl.NumberFormat('fr-FR').format(amount) + ' XOF'

export function createSavingsAccountColumns(): ColumnDef<SavingsAccountClient>[] {
  return [
    {
      accessorKey: 'user',
      header: () => h('div', { class: 'text-left text-xs' }, 'Client'),
      cell: ({ row }) =>
        h(SavingsClientInfoBloc, { client: row.original }),
    },
    {
      accessorKey: 'type',
      header: () => h('div', { class: 'text-left text-xs' }, 'Type'),
      cell: ({ row }) =>
        h(SavingsTypeBloc, { type: row.original.type }),
    },
    {
      accessorKey: 'total_amount',
      header: () => h('div', { class: 'text-right text-xs' }, 'Montant'),
      cell: ({ row }) =>
        h(
          'div',
          { class: 'text-right text-sm font-semibold min-w-[110px]' },
          formatAmount(row.original.total_amount),
        ),
    },
    {
      accessorKey: 'progression',
      header: () => h('div', { class: 'text-left text-xs' }, 'Progression'),
      cell: ({ row }) =>
        h(SavingsProgressionBloc, { client: row.original }),
    },
    {
      accessorKey: 'interests_earned',
      header: () => h('div', { class: 'text-right text-xs' }, 'Intérêts cumulés'),
      cell: ({ row }) => {
        const interests = row.original.interests_earned
        const rate = (row.original.type.annual_rate / 365).toFixed(4)
        return h('div', { class: 'text-right min-w-[120px]' }, [
          h('p', { class: 'text-sm font-medium text-emerald-600' }, `+${formatAmount(interests)}`),
          h('p', { class: 'text-xs text-muted-foreground' }, `${rate}%`),
        ])
      },
    },
    {
      accessorKey: 'status',
      header: () => h('div', { class: 'text-center text-xs' }, 'Statut'),
      cell: ({ row }) =>
        h('div', { class: 'flex justify-center' }, h(SavingsStatusBloc, { status: row.original.status })),
    },
    {
      id: 'actions',
      enableHiding: false,
      cell: ({ row }) =>
        h(SavingsActionsBloc, { client: row.original }),
    },
  ]
}
