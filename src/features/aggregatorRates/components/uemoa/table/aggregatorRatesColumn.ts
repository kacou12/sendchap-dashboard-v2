import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { AggregatorRate } from '../../../services/aggregator-rates-type'
import { RATE_STATUS_MAP } from './ratesStatusBadge'
import UpdateAggregatorRatesModal from '../modals/updateAggregatorRatesModal.vue'

export const aggregatorRatesColumn: ColumnDef<AggregatorRate>[] = [
  // ─── Agrégateur ───────────────────────────────────────────────────────────
  {
    accessorKey: 'name',
    size: 200,
    header: () => h('div', { class: 'text-xs text-left' }, 'Agregateur'),
    cell: ({ row }) => {
      const r = row.original
      return h('div', { class: 'flex items-center gap-2.5' }, [
        r.logo
          ? h('img', {
              src: r.logo,
              alt: r.name,
              class: 'w-7 h-7 rounded-full object-cover',
              onError: (e: Event) => {
                ;(e.target as HTMLImageElement).style.display = 'none'
              },
            })
          : h('span', {
              class:
                'w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0',
              style: { backgroundColor: r.color },
            }, r.name.charAt(0)),
        h('span', { class: 'text-sm font-semibold' }, r.name),
      ])
    },
  },

  // ─── Collecte (%) ─────────────────────────────────────────────────────────
  {
    accessorKey: 'collect_percent',
    size: 130,
    header: () =>
      h('div', { class: 'flex items-center gap-1 text-xs' }, [
        h('span', { class: 'w-3.5 h-3.5 rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-500 text-[9px] font-bold' }, '+'),
        'Collecte (%)',
      ]),
    cell: ({ row }) =>
      h(
        'span',
        {
          class: 'inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-medium',
        },
        `${row.original.collect_percent}%`,
      ),
  },

  // ─── Collecte (Fixe) ──────────────────────────────────────────────────────
  {
    accessorKey: 'collect_fixed',
    size: 130,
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
    size: 130,
    header: () =>
      h('div', { class: 'flex items-center gap-1 text-xs' }, [
        h('span', { class: 'w-3.5 h-3.5 rounded-full border-2 border-blue-500 flex items-center justify-center text-blue-500 text-[9px] font-bold' }, '+'),
        'Transfert (%)',
      ]),
    cell: ({ row }) =>
      h(
        'span',
        {
          class: 'inline-flex items-center px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium',
        },
        `${row.original.transfer_percent}%`,
      ),
  },

  // ─── Transfert (Fixe) ─────────────────────────────────────────────────────
  {
    accessorKey: 'transfer_fixed',
    size: 130,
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
        h(UpdateAggregatorRatesModal, { aggregator: row.original }),
      ]),
  },
]
