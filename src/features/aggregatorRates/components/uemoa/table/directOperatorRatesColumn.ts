import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { DirectOperatorRate } from '../../../services/aggregator-rates-type'
import { RATE_STATUS_MAP } from './ratesStatusBadge'
import UpdateDirectOperatorRatesModal from '../modals/updateDirectOperatorRatesModal.vue'

export const directOperatorRatesColumn: ColumnDef<DirectOperatorRate>[] = [
  // ─── Opérateur ────────────────────────────────────────────────────────────
  {
    accessorKey: 'name',
    size: 180,
    header: () => h('div', { class: 'text-xs text-left' }, 'Operateur'),
    cell: ({ row }) => {
      const r = row.original
      return h('div', { class: 'flex items-center gap-2' }, [
        r.logo
          ? h('img', {
              src: r.logo,
              alt: r.name,
              class: 'w-6 h-6 rounded-full object-cover',
              onError: (e: Event) => {
                ;(e.target as HTMLImageElement).style.display = 'none'
              },
            })
          : h('span', {
              class: 'w-6 h-6 rounded-full shrink-0',
              style: { backgroundColor: r.color },
            }),
        h('span', { class: 'text-sm font-semibold' }, r.name),
      ])
    },
  },

  // ─── Pays ─────────────────────────────────────────────────────────────────
  {
    accessorKey: 'country',
    size: 150,
    header: () => h('div', { class: 'text-xs text-left' }, 'Pays'),
    cell: ({ row }) => {
      const c = row.original.country
      return h('div', { class: 'flex items-center gap-2' }, [
        c.flag
          ? h('img', { src: c.flag, alt: c.iso_code, class: 'w-4 h-3 shrink-0 shadow-sm' })
          : null,
        h('span', { class: 'text-sm' }, c.name),
      ])
    },
  },

  // ─── Collecte (%) ─────────────────────────────────────────────────────────
  {
    accessorKey: 'collect_percent',
    size: 120,
    header: () =>
      h('div', { class: 'flex items-center gap-1 text-xs' }, [
        h('span', { class: 'w-3.5 h-3.5 rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-500 text-[9px] font-bold' }, '+'),
        'Collecte (%)',
      ]),
    cell: ({ row }) =>
      h(
        'span',
        { class: 'inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-medium' },
        `${row.original.collect_percent}%`,
      ),
  },

  // ─── Collecte (Fixe) ──────────────────────────────────────────────────────
  {
    accessorKey: 'collect_fixed',
    size: 120,
    header: () =>
      h('div', { class: 'flex items-center gap-1 text-xs' }, [
        h('span', { class: 'w-3.5 h-3.5 rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-500 text-[9px] font-bold' }, '+'),
        'Collecte (Fixe)',
      ]),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, `${row.original.collect_fixed.toLocaleString('fr-FR')} XOF`),
  },

  // ─── Transfert (%) ────────────────────────────────────────────────────────
  {
    accessorKey: 'transfer_percent',
    size: 120,
    header: () =>
      h('div', { class: 'flex items-center gap-1 text-xs' }, [
        h('span', { class: 'w-3.5 h-3.5 rounded-full border-2 border-blue-500 flex items-center justify-center text-blue-500 text-[9px] font-bold' }, '+'),
        'Transfert (%)',
      ]),
    cell: ({ row }) =>
      h(
        'span',
        { class: 'inline-flex items-center px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium' },
        `${row.original.transfer_percent}%`,
      ),
  },

  // ─── Transfert (Fixe) ─────────────────────────────────────────────────────
  {
    accessorKey: 'transfer_fixed',
    size: 120,
    header: () =>
      h('div', { class: 'flex items-center gap-1 text-xs' }, [
        h('span', { class: 'w-3.5 h-3.5 rounded-full border-2 border-blue-500 flex items-center justify-center text-blue-500 text-[9px] font-bold' }, '+'),
        'Transfert (Fixe)',
      ]),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, `${row.original.transfer_fixed.toLocaleString('fr-FR')} XOF`),
  },

  // ─── Statut ───────────────────────────────────────────────────────────────
  {
    accessorKey: 'status',
    size: 100,
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) => {
      const s = RATE_STATUS_MAP[row.original.status]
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
      h('div', { class: 'flex justify-end' }, [
        h(UpdateDirectOperatorRatesModal, { operator: row.original }),
      ]),
  },
]
