import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { KycVerification } from '../../services/conformity-type'
import KycStatusBadge from './KycStatusBadge.vue'
import KycDetailModal from '../modals/kycDetailModal.vue'

export const kycColumns: ColumnDef<KycVerification>[] = [
  {
    accessorKey: 'id',
    header: () => h('div', { class: 'text-xs text-left' }, 'ID'),
    cell: ({ row }) =>
      h('div', { class: 'text-sm font-medium text-neutral-700' }, row.original.id),
  },
  {
    accessorKey: 'user_name',
    header: () => h('div', { class: 'text-xs text-left' }, 'Utilisateur'),
    cell: ({ row }) =>
      h('div', { class: 'min-w-[140px]' }, [
        h('p', { class: 'text-sm font-medium text-neutral-900' }, row.original.user_name),
        h('p', { class: 'text-xs text-muted-foreground' }, row.original.user_phone),
      ]),
  },
  {
    accessorKey: 'country_iso',
    header: () => h('div', { class: 'text-xs text-left' }, 'Pays'),
    cell: ({ row }) =>
      h('img', {
        src: `https://flagcdn.com/w80/${row.original.country_iso}.png`,
        alt: row.original.country_iso,
        class: 'w-6 h-4 rounded-sm shadow-sm object-cover',
      }),
  },
  {
    accessorKey: 'type',
    header: () => h('div', { class: 'text-xs text-left' }, 'Type'),
    cell: ({ row }) =>
      h('div', { class: 'text-sm text-neutral-700' }, row.original.type),
  },
  {
    accessorKey: 'status',
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) => h(KycStatusBadge, { status: row.original.status }),
  },
  {
    accessorKey: 'date',
    header: () => h('div', { class: 'text-xs text-left' }, 'Date'),
    cell: ({ row }) =>
      h('div', { class: 'text-sm text-muted-foreground whitespace-nowrap' }, row.original.date),
  },
  {
    id: 'actions',
    enableHiding: false,
    size: 60,
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end' }, [
        h(KycDetailModal, {
          verification: row.original,
          onApprove: (_id: string, _comment: string) => {
            row.original.status = 'approved'
          },
          onReject: (_id: string, _comment: string) => {
            row.original.status = 'rejected'
          },
        }),
      ]),
  },
]
