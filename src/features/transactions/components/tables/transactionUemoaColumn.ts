import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import type { TransactionSearchDetailWeb } from '@/shared/types/transaction.types'

// ─── Formatters ───────────────────────────────────────────────────────────────

const formatAmount = (amount: number): string =>
  new Intl.NumberFormat('fr-FR').format(amount)

const formatDate = (dateStr: string): string => {
  const d = new Date(dateStr)
  const y = d.getFullYear()
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${y}-${mo}-${day} ${hh}:${mm}`
}

// ─── Provider badge styles ────────────────────────────────────────────────────

const PROVIDER_STYLES: Record<string, { bg: string; text: string }> = {
  'Orange Money': { bg: '#FFF3E0', text: '#E65100' },
  Wave: { bg: '#EFF6FF', text: '#1D4ED8' },
  'MTN MoMo': { bg: '#FEFCE8', text: '#92400E' },
  'Airtel Money': { bg: '#FFF0F0', text: '#B91C1C' },
  Interac: { bg: '#F3F4F6', text: '#374151' },
}

const getProviderStyle = (name: string) =>
  PROVIDER_STYLES[name] ?? { bg: '#F3F4F6', text: '#374151' }

// ─── Status badge styles ──────────────────────────────────────────────────────

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  Successful: { bg: '#DCFCE7', text: '#166534' },
  Pending: { bg: '#FEF9C3', text: '#854D0E' },
  Processing: { bg: '#DBEAFE', text: '#1E40AF' },
  Failed: { bg: '#FEE2E2', text: '#991B1B' },
}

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

// ─── Render helpers ───────────────────────────────────────────────────────────

const renderPhoneWithProvider = (
  phone: string,
  flagUrl: string,
  providerName: string | undefined,
) => {
  const providerStyle = providerName ? getProviderStyle(providerName) : null

  return h('div', { class: 'flex flex-col gap-1 min-w-[180px]' }, [
    h('div', { class: 'flex items-center gap-1.5 text-sm text-gray-700' }, [
      h('img', {
        src: flagUrl,
        class: 'w-5 h-3.5 object-cover rounded-sm inline-block',
        alt: '',
        onError: (e: Event) => {
          ;(e.target as HTMLImageElement).style.display = 'none'
        },
      }),
      h('span', {}, phone),
    ]),
    providerName && providerStyle
      ? h(
          'span',
          {
            class: 'text-xs px-2 py-0.5 rounded-md font-medium w-fit',
            style: { backgroundColor: providerStyle.bg, color: providerStyle.text },
          },
          providerName,
        )
      : null,
  ])
}

const renderStatusBadge = (status: string, label: string) => {
  const style = STATUS_STYLES[status] ?? { bg: '#F3F4F6', text: '#374151' }
  return h(
    'span',
    {
      class:
        'inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap',
      style: { backgroundColor: style.bg, color: style.text },
    },
    [h('span', { class: 'text-base leading-none' }, '⊙'), h('span', {}, label)],
  )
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
      return renderPhoneWithProvider(
        t.payer_phone,
        t.payer_country_image_url,
        t.payer_provider?.name,
      )
    },
  },
  {
    accessorKey: 'beneficiary_phone',
    header: () => h('div', { class: 'text-xs text-left' }, 'Tel. Bénéficiaire'),
    cell: ({ row }) => {
      const t = row.original
      return renderPhoneWithProvider(
        t.beneficiary_phone,
        t.beneficiary_country_image_url,
        t.beneficiary_provider?.name,
      )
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
        h(
          'span',
          { class: 'text-xs text-gray-500' },
          `Frais: ${formatAmount(t.fees)} ${currency}`,
        ),
      ])
    },
  },
  {
    accessorKey: 'payment_status',
    header: () => h('div', { class: 'text-xs text-left' }, 'Prelevement'),
    cell: ({ row }) =>
      renderStatusBadge(
        row.original.payment_status,
        PAYMENT_STATUS_LABEL[row.original.payment_status] ?? row.original.payment_status,
      ),
  },
  {
    accessorKey: 'transfer_status',
    header: () => h('div', { class: 'text-xs text-left' }, 'Statut'),
    cell: ({ row }) =>
      renderStatusBadge(
        row.original.transfer_status,
        TRANSFER_STATUS_LABEL[row.original.transfer_status] ?? row.original.transfer_status,
      ),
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
    cell: () =>
      h('div', { class: 'flex justify-end' }, [
        h(
          'button',
          {
            class:
              'text-gray-400 hover:text-gray-700 text-xl leading-none px-1 transition-colors',
          },
          '⋯',
        ),
      ]),
  },
]
