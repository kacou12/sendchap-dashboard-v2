import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { CountrySetting } from '../../../services/corridors-type'
import UpdateSettingModal from '../modals/updateSettingModal.vue'

export const settingsColumn: ColumnDef<CountrySetting>[] = [
  // ─── Pays ─────────────────────────────────────────────────────────────────
  {
    accessorKey: 'country',
    size: 160,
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

  // ─── Frais (%) ────────────────────────────────────────────────────────────
  {
    accessorKey: 'fees_percent',
    size: 110,
    header: () => h('div', { class: 'text-xs text-left' }, 'Frais (%)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, `${row.original.fees_percent} %`),
  },

  // ─── Frais internationaux (%) ─────────────────────────────────────────────
  {
    accessorKey: 'international_fees_percent',
    size: 160,
    header: () => h('div', { class: 'text-xs text-left' }, 'Frais internationaux (%)'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, `${row.original.international_fees_percent} %`),
  },

  // ─── Limite quotidienne non-vérifié ───────────────────────────────────────
  {
    accessorKey: 'daily_limit_unverified',
    size: 190,
    header: () => h('div', { class: 'text-xs text-left' }, 'Limite quotidienne non-vérifié'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.daily_limit_unverified.toLocaleString('fr-FR')),
  },

  // ─── Limite mensuelle non-vérifié ─────────────────────────────────────────
  {
    accessorKey: 'monthly_limit_unverified',
    size: 190,
    header: () => h('div', { class: 'text-xs text-left' }, 'Limite mensuelle non-vérifié'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.monthly_limit_unverified.toLocaleString('fr-FR')),
  },

  // ─── Limite journalière vérifié ───────────────────────────────────────────
  {
    accessorKey: 'daily_limit_verified',
    size: 180,
    header: () => h('div', { class: 'text-xs text-left' }, 'Limite journalière vérifié'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.daily_limit_verified.toLocaleString('fr-FR')),
  },

  // ─── Limite mensuelle vérifié ─────────────────────────────────────────────
  {
    accessorKey: 'monthly_limit_verified',
    size: 180,
    header: () => h('div', { class: 'text-xs text-left' }, 'Limite mensuelle vérifié'),
    cell: ({ row }) =>
      h('span', { class: 'text-sm' }, row.original.monthly_limit_verified.toLocaleString('fr-FR')),
  },

  // ─── Cartes cadeaux ───────────────────────────────────────────────────────
  {
    accessorKey: 'gift_cards_available',
    size: 160,
    header: () => h('div', { class: 'text-xs text-left' }, 'Cartes cadeaux'),
    cell: ({ row }) => {
      const available = row.original.gift_cards_available
      return h(
        'span',
        {
          class: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${
            available
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-neutral-100 text-neutral-500 border-neutral-200'
          }`,
        },
        available ? 'Oui' : 'Non',
      )
    },
  },

  // ─── Actions ──────────────────────────────────────────────────────────────
  {
    id: 'actions',
    enableHiding: false,
    size: 60,
    cell: ({ row }) => h(UpdateSettingModal, { setting: row.original }),
  },
]
