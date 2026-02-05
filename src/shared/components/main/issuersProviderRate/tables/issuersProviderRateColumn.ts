import type { ColumnDef } from '@tanstack/vue-table'

import { h } from 'vue'

import type { IssuerProviderRateResponse } from '@/services/issuer-provider-rate/Issuer-provider-rate-type'
import IssuersProviderRateActionDropdownGroupedBloc from './issuersProviderRateActionDropdownGroupedBloc.vue'

export const issuersProviderRateColumn: ColumnDef<IssuerProviderRateResponse>[] = [
  {
    accessorKey: 'id',

    size: 500,
    header: () => h('div', { class: 'text-left text-xs ' }, 'id'),

    cell: ({ row }) => {
      const rowOriginal: IssuerProviderRateResponse = row.original

      return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.id)
    },
  },

  {
    accessorKey: 'issuer',

    size: 500,
    header: () => h('div', { class: 'text-left text-xs ' }, "nom de l'agregateur"),

    cell: ({ row }) => {
      const rowOriginal: IssuerProviderRateResponse = row.original

      return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.issuer_name)
    },
  },
  {
    accessorKey: 'providers',

    size: 500,
    header: () => h('div', { class: 'text-left text-xs ' }, 'nombre de providers'),

    cell: ({ row }) => {
      const rowOriginal: IssuerProviderRateResponse = row.original
      const count_issuer_providers = rowOriginal.countries.map(
        (country) => country.providers,
      ).length

      return h('div', { class: 'text-left min-w-[250px]' }, count_issuer_providers)
    },
  },

  {
    id: 'actions',
    enableHiding: false,
    size: 116,
    cell: ({ row }) => {
      const rowOriginal: IssuerProviderRateResponse = row.original

      return h(
        'div',
        { class: 'text-right flex justify-end' },
        h(IssuersProviderRateActionDropdownGroupedBloc, {
          issuerProviderRate: rowOriginal,
        }),
      )
    },
  },
]

// ---------------- \\\

// export const issuersProviderRateColumn: ColumnDef<IssuerProviderRateResponse>[] = [
//   {
//     accessorKey: 'id',

//     size: 500,
//     header: () => h('div', { class: 'text-left text-xs ' }, 'id'),

//     cell: ({ row }) => {
//       const rowOriginal: IssuerProviderRateResponse = row.original

//       return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.id)
//     },
//   },
//   {
//     accessorKey: 'provider',

//     size: 500,
//     header: () => h('div', { class: 'text-left text-xs ' }, 'nom du provider'),

//     cell: ({ row }) => {
//       const rowOriginal: IssuerProviderRateResponse = row.original

//       return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.provider.name)
//     },
//   },
//   {
//     accessorKey: 'issuer',

//     size: 500,
//     header: () => h('div', { class: 'text-left text-xs ' }, "nom de l'agregateur"),

//     cell: ({ row }) => {
//       const rowOriginal: IssuerProviderRateResponse = row.original

//       return h('div', { class: 'text-left min-w-[250px]' }, rowOriginal.issuer.name)
//     },
//   },
//   {
//     accessorKey: 'cashout_rate',

//     header: () => h('div', { class: 'text-left text-xs' }, 'collecte'),
//     cell: ({ row }) => {
//       const rowOriginal: IssuerProviderRateResponse = row.original
//       return h(
//         'div',
//         { class: 'text-left  text-neutral-20 text-sm min-w-[150px]' },
//         `${rowOriginal.cashout_rate}%`,
//       )
//     },
//   },
//   {
//     accessorKey: 'cashin_rate',
//     header: () => h('div', { class: 'text-left text-xs' }, 'transfert '),
//     cell: ({ row }) => {
//       const rowOriginal: IssuerProviderRateResponse = row.original
//       //   const testDate = new Date(date)

//       return h(
//         'div',
//         { class: 'text-left  text-neutral-20 text-sm min-w-[150px]' },
//         `${rowOriginal.cashin_rate}%`,
//       )
//     },
//   },
//   {
//     id: 'actions',
//     enableHiding: false,
//     size: 116,
//     cell: ({ row }) => {
//       const rowOriginal: IssuerProviderRateResponse = row.original

//       return h(
//         'div',
//         { class: 'text-right flex justify-end' },
//         h(IssuersProviderRateActionDropdownBloc, {
//           issuersProviderRate: rowOriginal,
//         }),
//       )
//     },
//   },
// ]
