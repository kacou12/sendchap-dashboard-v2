import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { LocalFee } from '../../../services/corridors-type'
import { CORRIDOR_STATUS_MAP } from './corridorsStatusBadge'
import UpdateFeeModal from '../modals/updateFeeModal.vue'

export const localFeesColumn: ColumnDef<LocalFee>[] = [
  // ─── Pays ─────────────────────────────────────────────────────────────────
  {
    accessorKey: 'country',
    size: 180,
    header: () => h('div', { class: 'text-xs text-left' }, 'Pays'),
    cell: ({ row }) => {
      const c = row.original.country
      return h('div', { class: 'flex items-center gap-2' }, [
        c.flag
          ? h('img', { src: c.flag, alt: c.iso_code, class: 'w-4 h-3 shrink-0 shadow-sm' })
          : null,
        h('span', { class: 'text-sm font-semibold' }, c.name),
      ])
    },
  },

  // ─── Opérateur ────────────────────────────────────────────────────────────
  {
    accessorKey: 'operator',
    size: 180,
    header: () => h('div', { class: 'text-xs text-left' }, 'Operateur'),
    cell: ({ row }) => {
      const op = row.original.operator
      return h('div', { class: 'flex items-center gap-2' }, [
        h(
          'span',
          {
            class: 'w-4 h-4 rounded-full shrink-0 flex items-center justify-center',
            style: { backgroundColor: op.color },
          },
          [
            op.logo
              ? h('img', {
                  src: op.logo,
                  alt: op.name,
                  class: 'w-4 h-4 rounded-full object-cover',
                  onError: (e: Event) => {
                    ;(e.target as HTMLImageElement).style.display = 'none'
                  },
                })
              : null,
          ],
        ),
        h('span', { class: 'text-sm font-medium' }, op.name),
      ])
    },
  },

  // ─── Frais fixe ───────────────────────────────────────────────────────────
  {
    accessorKey: 'fixed_fee',
    size: 130,
    header: () => h('div', { class: 'text-xs text-left' }, 'Frais fixe (XOF)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.fixed_fee.toLocaleString('fr-FR')),
  },

  // ─── Frais variable ───────────────────────────────────────────────────────
  {
    accessorKey: 'variable_fee',
    size: 150,
    header: () => h('div', { class: 'text-xs text-left' }, 'Frais variable (%)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, `${row.original.variable_fee}%`),
  },

  // ─── Min ──────────────────────────────────────────────────────────────────
  {
    accessorKey: 'min_fee',
    size: 110,
    header: () => h('div', { class: 'text-xs text-left' }, 'Min (XOF)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.min_fee.toLocaleString('fr-FR')),
  },

  // ─── Max ──────────────────────────────────────────────────────────────────
  {
    accessorKey: 'max_fee',
    size: 110,
    header: () => h('div', { class: 'text-xs text-left' }, 'Max (XOF)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.max_fee.toLocaleString('fr-FR')),
  },

  // ─── Statut ───────────────────────────────────────────────────────────────
  {
    accessorKey: 'status',
    size: 100,
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) => {
      const s = CORRIDOR_STATUS_MAP[row.original.status]
      return h(
        'span',
        {
          class: 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
          style: { backgroundColor: s.color, color: s.textColor, borderColor: s.border },
        },
        s.label,
      )
    },
  },

  // ─── Actions ──────────────────────────────────────────────────────────────
  {
    id: 'actions',
    enableHiding: false,
    size: 60,
    cell: ({ row }) =>
      h(UpdateFeeModal, { fee: row.original, feeType: 'local' }),
  },
]
