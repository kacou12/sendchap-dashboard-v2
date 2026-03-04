import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { ExternalCorridorFee } from '../../../services/corridors-type'
import { CORRIDOR_STATUS_MAP } from './corridorsStatusBadge'
import UpdateFeeModal from '../modals/updateFeeModal.vue'

function corridorCell(
  from: ExternalCorridorFee['from_country'],
  to: ExternalCorridorFee['to_country'],
) {
  return h('div', { class: 'flex items-center gap-1.5' }, [
    from.flag
      ? h('img', { src: from.flag, alt: from.iso_code, class: 'w-4 h-3 shrink-0 shadow-sm' })
      : null,
    h('span', { class: 'text-neutral-400 text-xs' }, '→'),
    to.flag
      ? h('img', { src: to.flag, alt: to.iso_code, class: 'w-4 h-3 shrink-0 shadow-sm' })
      : null,
    h('span', { class: 'text-sm font-medium ml-1' }, `${from.name} vers ${to.name}`),
  ])
}

export const externalCorridorColumn: ColumnDef<ExternalCorridorFee>[] = [
  // ─── Corridor ─────────────────────────────────────────────────────────────
  {
    accessorKey: 'from_country',
    size: 260,
    header: () => h('div', { class: 'text-xs text-left' }, 'Corridor'),
    cell: ({ row }) => corridorCell(row.original.from_country, row.original.to_country),
  },

  // ─── Zone ─────────────────────────────────────────────────────────────────
  {
    accessorKey: 'zone',
    size: 160,
    header: () => h('div', { class: 'text-xs text-left' }, 'Zone'),
    cell: ({ row }) =>
      h(
        'span',
        {
          class:
            'inline-flex items-center px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-medium border border-primary/20',
        },
        row.original.zone,
      ),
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
      h(UpdateFeeModal, { fee: row.original, feeType: 'external' }),
  },
]
