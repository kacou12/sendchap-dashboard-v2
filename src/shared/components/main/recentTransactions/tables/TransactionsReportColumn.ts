import type { TransactionReportResponse } from '@/services/transactions/transaction-type'
import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import DownloadTransactionReport from './downloadTransactionReport.vue'

// Définissez votre type de données pour les rapports

export const transactionsReportColumns: ColumnDef<TransactionReportResponse>[] = [
  {
    accessorKey: 'ID',
    header: () => h('div', { class: 'text-left text-xs' }, 'ID RAPPORT'),
    cell: ({ row }) => {
      const reportId: string = row.original.id
      return h('div', { class: 'text-left text-sm text-neutral-20' }, reportId)
    },
  },
  {
    accessorKey: 'report_type',
    header: () => h('div', { class: 'text-left text-xs' }, 'TYPE DE RAPPORT'),
    cell: ({ row }) => {
      const reportType: string = row.original.report_type
      const displayText = reportType === 'collecte' ? 'Collecte' : 'Transfert'

      return h('div', { class: 'text-left text-sm text-neutral-20' }, displayText)
    },
  },
  {
    accessorKey: 'date',
    header: () => h('div', { class: 'text-left text-xs' }, 'DATE'),
    cell: ({ row }) => {
      const date: string = row.original.date
      const formattedDate = new Date(date).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })

      return h('div', { class: 'text-left text-sm text-neutral-20' }, formattedDate)
    },
  },
  {
    accessorKey: 'status',
    header: () => h('div', { class: 'text-left text-xs' }, 'ÉTAT'),
    cell: ({ row }) => {
      const status: string = row.getValue('status')

      // Icône de statut (comme dans votre image avec la coche verte)
      return h(
        'div',
        { class: 'flex items-center' },
        h('div', {
          class: 'w-6 h-6 rounded-full bg-success-light flex items-center justify-center',
          innerHTML:
            '<svg class="w-4 h-4 text-success-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>',
        }),
      )
    },
  },
  {
    id: 'actions',
    header: () => h('div', { class: 'text-center text-xs' }, 'ACTIONS'),
    cell: ({ row }) => {
      const report = row.original

      // Bouton de téléchargement
      return h(
        'div',
        { class: 'flex justify-center' },
        h(DownloadTransactionReport, {
          report: report,
        }),
      )
    },
  },
]
