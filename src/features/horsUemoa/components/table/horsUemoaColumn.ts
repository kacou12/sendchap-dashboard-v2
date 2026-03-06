import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { HorsUemoaDestination } from '../../services/hors-uemoa-type'
import { HORS_UEMOA_STATUS_MAP } from './horsUemoaStatusBadge'
import UpdateHorsUemoaModal from '../modals/updateHorsUemoaModal.vue'

const flagUrl = (iso: string) => `https://flagcdn.com/w80/${iso.toLowerCase()}.png`

export const horsUemoaColumn: ColumnDef<HorsUemoaDestination>[] = [
  // ─── Pays ─────────────────────────────────────────────────────────────────
  {
    accessorKey: 'country_name',
    size: 180,
    header: () => h('div', { class: 'text-xs text-left' }, 'Pays'),
    cell: ({ row }) => {
      const d = row.original
      return h('div', { class: 'flex items-center gap-2' }, [
        h('img', {
          src: flagUrl(d.iso_code),
          alt: d.iso_code,
          class: 'w-5 h-3.5 shrink-0 shadow-sm rounded-sm object-cover',
        }),
        h('span', { class: 'text-sm font-semibold' }, d.country_name),
      ])
    },
  },

  // ─── Code ISO ─────────────────────────────────────────────────────────────
  {
    accessorKey: 'iso_code',
    size: 80,
    header: () => h('div', { class: 'text-xs text-left' }, 'Code'),
    cell: ({ row }) =>
      h(
        'span',
        { class: 'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono bg-neutral-100 text-neutral-600' },
        row.original.iso_code,
      ),
  },

  // ─── Devise ───────────────────────────────────────────────────────────────
  {
    accessorKey: 'currency',
    size: 90,
    header: () => h('div', { class: 'text-xs text-left' }, 'Devise'),
    cell: ({ row }) =>
      h(
        'span',
        { class: 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100' },
        row.original.currency,
      ),
  },

  // ─── Partenaire ───────────────────────────────────────────────────────────
  {
    accessorKey: 'partner',
    size: 160,
    header: () => h('div', { class: 'text-xs text-left' }, 'Partenaire'),
    cell: ({ row }) => {
      const p = row.original.partner
      return h('div', { class: 'flex items-center gap-2' }, [
        h('span', {
          class: 'w-3 h-3 rounded-full shrink-0',
          style: { backgroundColor: p.color },
        }),
        h('span', { class: 'text-sm font-medium' }, p.name),
      ])
    },
  },

  // ─── Frais fixe ───────────────────────────────────────────────────────────
  {
    accessorKey: 'fixed_fee',
    size: 120,
    header: () => h('div', { class: 'text-xs text-left' }, 'Frais fixe (XOF)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.fixed_fee.toLocaleString('fr-FR')),
  },

  // ─── Frais variable ───────────────────────────────────────────────────────
  {
    accessorKey: 'variable_fee',
    size: 110,
    header: () => h('div', { class: 'text-xs text-left' }, 'Frais (%)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, `${row.original.variable_fee}%`),
  },

  // ─── Statut ───────────────────────────────────────────────────────────────
  {
    accessorKey: 'status',
    size: 110,
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) => {
      const s = HORS_UEMOA_STATUS_MAP[row.original.status]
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
    cell: ({ row }) => h(UpdateHorsUemoaModal, { destination: row.original }),
  },
]
