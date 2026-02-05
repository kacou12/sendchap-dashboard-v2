import type { ColumnDef } from '@tanstack/vue-table'

import { h } from 'vue'

import { formatRelativeDate } from '@/shared/lib/utils'

import CountryActionDropdownBloc from './countryActionDropdownBloc.vue'
import type { CountryResponse } from '@/services/country/country-type'

export const countriesColumn: ColumnDef<CountryResponse>[] = [
  {
    accessorKey: 'name',
    // size: 100,
    // maxSize: 100,
    size: 500,
    header: () => h('div', { class: 'text-left text-xs ' }, 'nom du Country'),

    cell: ({ row }) => {
      const rowOriginal: CountryResponse = row.original

      return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.name)
    },
  },
  {
    accessorKey: 'code',
    // size: 100,
    // maxSize: 100,
    size: 500,
    header: () => h('div', { class: 'text-left text-xs ' }, 'Code'),

    cell: ({ row }) => {
      const rowOriginal: CountryResponse = row.original

      return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.code)
    },
  },
  {
    accessorKey: 'iso_code',
    // size: 100,
    // maxSize: 100,
    size: 500,
    header: () => h('div', { class: 'text-left text-xs ' }, 'Iso code'),

    cell: ({ row }) => {
      const rowOriginal: CountryResponse = row.original

      return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.iso_code)
    },
  },
  {
    accessorKey: 'phonenumber_length',
    // size: 100,
    // maxSize: 100,
    size: 500,
    header: () => h('div', { class: 'text-left text-xs ' }, 'Longueur du numéro de téléphone'),

    cell: ({ row }) => {
      const rowOriginal: CountryResponse = row.original

      return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.phonenumber_length)
    },
  },
  // ACTIONS
  {
    id: 'actions',
    enableHiding: false,
    size: 116,
    cell: ({ row }) => {
      const rowOriginal: CountryResponse = row.original

      return h(
        'div',
        { class: 'text-right flex justify-end' },
        h(CountryActionDropdownBloc, {
          country: rowOriginal,
        }),
      )
    },
  },
]
