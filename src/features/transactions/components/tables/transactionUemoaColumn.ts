import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { TransactionSearchDetailWeb } from '@/shared/types/transaction.types'
import type { TransactionResponse } from '@/features/transactions/services/transaction-type'
import PhoneWithProvider from './PhoneWithProvider.vue'
import StatusBadge from './StatusBadge.vue'
import TransactionUemoaActionDropdown from './transactionUemoaActionDropdown.vue'

// ─── Formatters ───────────────────────────────────────────────────────────────

const formatAmount = (amount: number): string => new Intl.NumberFormat('fr-FR').format(amount)

const formatDate = (dateStr: string): string => {
  const d = new Date(dateStr)
  const y = d.getFullYear()
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${y}-${mo}-${day} ${hh}:${mm}`
}

// ─── Status labels ────────────────────────────────────────────────────────────

const PAYMENT_STATUS_LABEL: Record<string, string> = {
  Successful: 'Prélevé',
  Pending: 'En attente',
  Processing: 'En cours',
  Failed: 'Échoué',
}

const TRANSFER_STATUS_LABEL: Record<string, string> = {
  Successful: 'Complete',
  Pending: 'En attente',
  Processing: 'En cours',
  Failed: 'Échoué',
}

// ─── Column Definitions ───────────────────────────────────────────────────────

export const transactionUemoaColumn: ColumnDef<TransactionSearchDetailWeb>[] = [
  {
    accessorKey: 'payer_name',
    header: () => h('div', { class: 'text-xs text-left' }, 'Expéditeur'),
    cell: ({ row }) =>
      h(
        'div',
        { class: 'text-sm font-medium text-gray-900 min-w-[140px]' },
        row.original.payer_name,
      ),
  },
  {
    accessorKey: 'payer_phone',
    header: () => h('div', { class: 'text-xs text-left' }, 'Tel. Expéditeur'),
    cell: ({ row }) => {
      const t = row.original
      return h(PhoneWithProvider, {
        phone: t.payer_phone,
        flagUrl: t.payer_country_image_url,
        providerName: t.payer_provider?.name,
      })
    },
  },
  {
    accessorKey: 'beneficiary_phone',
    header: () => h('div', { class: 'text-xs text-left' }, 'Tel. Bénéficiaire'),
    cell: ({ row }) => {
      const t = row.original
      return h(PhoneWithProvider, {
        phone: t.beneficiary_phone,
        flagUrl: t.beneficiary_country_image_url,
        providerName: t.beneficiary_provider?.name,
      })
    },
  },
  {
    accessorKey: 'amount',
    header: () => h('div', { class: 'text-xs text-left' }, 'Montant'),
    cell: ({ row }) => {
      const t = row.original
      const currency = t.currency ?? 'XOF'
      return h('div', { class: 'flex flex-col min-w-[120px]' }, [
        h(
          'span',
          { class: 'font-semibold text-sm text-gray-900' },
          `${formatAmount(t.amount)} ${currency}`,
        ),
        h('span', { class: 'text-xs text-gray-500' }, `Frais: ${formatAmount(t.fees)} ${currency}`),
      ])
    },
  },
  {
    accessorKey: 'payment_status',
    header: () => h('div', { class: 'text-xs text-left' }, 'Prelevement'),
    cell: ({ row }) =>
      h(StatusBadge, {
        status: row.original.payment_status,
        label: PAYMENT_STATUS_LABEL[row.original.payment_status] ?? row.original.payment_status,
      }),
  },
  {
    accessorKey: 'transfer_status',
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) =>
      h(StatusBadge, {
        status: row.original.transfer_status,
        label: TRANSFER_STATUS_LABEL[row.original.transfer_status] ?? row.original.transfer_status,
      }),
  },
  {
    accessorKey: 'created_at',
    header: () => h('div', { class: 'text-xs text-left' }, 'Date'),
    cell: ({ row }) =>
      h(
        'div',
        { class: 'text-sm text-gray-600 whitespace-nowrap' },
        formatDate(row.original.created_at),
      ),
  },
  {
    id: 'actions',
    enableHiding: false,
    size: 60,
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end' }, [
        h(TransactionUemoaActionDropdown, {
          transaction: row.original as TransactionResponse,
        }),
      ]),
  },
]
