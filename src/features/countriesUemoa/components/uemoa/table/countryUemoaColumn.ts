import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { CountryUemoaResponse } from '../../../services/countries-uemoa-type'
import CountryUemoaActionDropdown from './countryUemoaActionDropdown.vue'

export const countryUemoaColumn: ColumnDef<CountryUemoaResponse>[] = [
  // ─── Pays ─────────────────────────────────────────────────────────────────
  {
    accessorKey: 'name',
    size: 220,
    header: () => h('div', { class: 'text-xs text-left' }, 'Pays'),
    cell: ({ row }) => {
      const c = row.original
      return h('div', { class: 'flex items-center gap-3 min-w-[180px]' }, [
        c.flag
          ? h('img', {
              src: c.flag,
              alt: c.iso_code,
              class: 'w-4 h-3  shrink-0 shadow-sm',
            })
          : null,
        h('div', {}, [
          h('p', { class: 'text-sm font-semibold text-foreground' }, c.name),
          c.capitale ? h('p', { class: 'text-xs text-muted-foreground' }, c.capitale) : null,
        ]),
      ])
    },
  },

  // ─── Code ISO ─────────────────────────────────────────────────────────────
  {
    accessorKey: 'iso_code',
    size: 100,
    header: () => h('div', { class: 'text-xs text-left' }, 'Code ISO'),
    cell: ({ row }) =>
      h(
        'span',
        {
          class:
            'inline-flex items-center px-2 py-0.5 rounded-md bg-neutral-100 text-xs font-mono font-semibold text-neutral-700',
        },
        row.original.iso_code,
      ),
  },

  // ─── Devise ───────────────────────────────────────────────────────────────
  {
    accessorKey: 'devise',
    size: 140,
    header: () => h('div', { class: 'text-xs text-left' }, 'Devise'),
    cell: ({ row }) => {
      const c = row.original
      return h('div', { class: 'flex flex-col' }, [
        h('span', { class: 'text-sm font-semibold' }, c.devise ?? '—'),
        h('span', { class: 'text-xs text-muted-foreground' }, c.devise_name ?? ''),
      ])
    },
  },

  // ─── Indicatif ────────────────────────────────────────────────────────────
  {
    accessorKey: 'code',
    size: 100,
    header: () => h('div', { class: 'text-xs text-left' }, 'Indicatif'),
    cell: ({ row }) => h('span', { class: 'text-sm font-medium' }, `+${row.original.code}`),
  },

  // ─── Chiffres tel. ────────────────────────────────────────────────────────
  {
    accessorKey: 'phonenumber_length',
    size: 120,
    header: () => h('div', { class: 'text-xs text-left' }, 'Chiffres tél.'),
    cell: ({ row }) =>
      h(
        'span',
        {
          class:
            'inline-flex items-center px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium',
        },
        `${row.original.phonenumber_length} chiffres`,
      ),
  },

  // ─── Opérateurs ───────────────────────────────────────────────────────────
  {
    accessorKey: 'operators',
    size: 220,
    header: () => h('div', { class: 'text-xs text-left' }, 'Opérateurs'),
    cell: ({ row }) => {
      const ops = row.original.operators
      const visible = ops.slice(0, 2)
      const extra = ops.length - 2

      return h('div', { class: 'flex items-center gap-1 flex-wrap' }, [
        ...visible.map((op) =>
          h(
            'span',
            {
              class:
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-white text-xs font-medium',
              style: { backgroundColor: op.color },
            },
            [
              op.logo
                ? h('img', {
                    src: op.logo,
                    alt: op.name,
                    class: 'w-3.5 h-3.5 rounded-full object-cover bg-white',
                    onError: (e: Event) => {
                      ;(e.target as HTMLImageElement).style.display = 'none'
                    },
                  })
                : null,
              op.name,
            ],
          ),
        ),
        extra > 0
          ? h(
              'span',
              {
                class:
                  'inline-flex items-center px-2 py-0.5 rounded-full bg-neutral-200 text-neutral-600 text-xs font-medium',
              },
              `+${extra}`,
            )
          : null,
      ])
    },
  },

  // ─── Statut ───────────────────────────────────────────────────────────────
  {
    accessorKey: 'active',
    size: 100,
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) => {
      const active = row.original.active
      return h(
        'span',
        {
          class: active
            ? 'inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-medium'
            : 'inline-flex items-center px-2 py-0.5 rounded-full bg-red-500/10 text-red-600 text-xs font-medium',
        },
        active ? 'Actif' : 'Inactif',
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
        h(CountryUemoaActionDropdown, { country: row.original }),
      ]),
  },
]
