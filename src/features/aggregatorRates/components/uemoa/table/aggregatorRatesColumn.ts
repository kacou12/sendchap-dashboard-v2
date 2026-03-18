import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { AggregatorRate } from '../../../services/aggregator-rates-type'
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

  // ─── Nombre de pays ───────────────────────────────────────────────────────
  {
    id: 'countries_count',
    size: 150,
    header: () => h('div', { class: 'text-xs text-left' }, 'Nombre de pays'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, `${row.original.operators.length}`),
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
