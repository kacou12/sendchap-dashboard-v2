import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { ExportLine } from '../../services/export-type'
import ExportStatusBadge from './ExportStatusBadge.vue'
import ExportRowCell from './ExportRowCell.vue'
import DownloadTransactionReport from './downloadTransactionReport.vue'

// ─── Formatters ───────────────────────────────────────────────────────────────

const formatDate = (dateStr: string): string => {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const y = d.getFullYear()
  return `${day}/${mo}/${y}`
}

const STATUS_LABEL: Record<string, string> = {
  completed: 'Terminé',
  processing: 'En cours',
  failed: 'Échoué',
}

// ─── Column Definitions ───────────────────────────────────────────────────────

export const exportColumn: ColumnDef<ExportLine>[] = [
  {
    accessorKey: 'filename',
    header: () => h('div', { class: 'text-xs text-left' }, 'Nom du fichier'),
    cell: ({ row }) => {
      const e = row.original
      return h(ExportRowCell, {
        filename: e.filename,
        triggerMode: e.trigger_mode,
        type: e.type,
        createdAt: e.created_at,
      })
    },
  },
  {
    accessorKey: 'country_iso',
    header: () => h('div', { class: 'text-xs text-left' }, 'Pays'),
    cell: ({ row }) => {
      const e = row.original
      return h('div', { class: 'flex items-center gap-2' }, [
        h('img', {
          src: `https://flagcdn.com/w20/${e.country_iso.toLowerCase()}.png`,
          alt: e.country_iso,
          class: 'w-5 h-auto',
          style: { borderRadius: '0' },
        }),
        h('span', { class: 'text-sm font-medium text-gray-700' }, e.country_iso),
      ])
    },
  },
  {
    accessorKey: 'start_date',
    header: () => h('div', { class: 'text-xs text-left' }, 'Période début'),
    cell: ({ row }) =>
      h(
        'div',
        { class: 'text-sm text-gray-600 whitespace-nowrap' },
        formatDate(row.original.start_date),
      ),
  },
  {
    accessorKey: 'end_date',
    header: () => h('div', { class: 'text-xs text-left' }, 'Période fin'),
    cell: ({ row }) =>
      h(
        'div',
        { class: 'text-sm text-gray-600 whitespace-nowrap' },
        formatDate(row.original.end_date),
      ),
  },
  {
    accessorKey: 'format',
    header: () => h('div', { class: 'text-xs text-left' }, 'Format'),
    cell: ({ row }) =>
      h('div', { class: 'text-sm text-gray-600 font-medium' }, row.original.format),
  },
  {
    accessorKey: 'status',
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) =>
      h(ExportStatusBadge, {
        status: row.original.status,
        label: STATUS_LABEL[row.original.status] ?? row.original.status,
      }),
  },
  {
    accessorKey: 'file_size',
    header: () => h('div', { class: 'text-xs text-left' }, 'Taille'),
    cell: ({ row }) =>
      h('div', { class: 'text-sm text-gray-600 whitespace-nowrap' }, row.original.file_size),
  },
  {
    id: 'actions',
    enableHiding: false,
    size: 60,
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end' }, [
        h(DownloadTransactionReport, { exportLine: row.original }),
      ]),
  },
]
