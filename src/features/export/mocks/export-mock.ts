import type { ExportFiltersPayload, ExportLine, ExportListResponse } from '../services/export-type'

const FLAG_URL = (iso: string) => `https://flagcdn.com/w20/${iso.toLowerCase()}.png`

export const EXPORT_MOCK: ExportLine[] = [
  {
    id: 'exp-001',
    filename: 'Collecte_Senegal_08-03-2026',
    trigger_mode: 'Auto',
    type: 'Collecte',
    country_iso: 'SN',
    country_name: 'Sénégal',
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '2.3 MB',
    download_url: '#',
    total_rows: 4821,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-002',
    filename: "Collecte_CotedIvoire_08-03-2026",
    trigger_mode: 'Auto',
    type: 'Collecte',
    country_iso: 'CI',
    country_name: "Côte d'Ivoire",
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '1.5 MB',
    download_url: '#',
    total_rows: 3102,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-003',
    filename: 'Collecte_Mali_08-03-2026',
    trigger_mode: 'Auto',
    type: 'Collecte',
    country_iso: 'ML',
    country_name: 'Mali',
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '1.0 MB',
    download_url: '#',
    total_rows: 2087,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-004',
    filename: 'Collecte_BurkinaFaso_08-03-2026',
    trigger_mode: 'Auto',
    type: 'Collecte',
    country_iso: 'BF',
    country_name: 'Burkina Faso',
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '2.0 MB',
    download_url: '#',
    total_rows: 4150,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-005',
    filename: 'Collecte_Benin_08-03-2026',
    trigger_mode: 'Auto',
    type: 'Collecte',
    country_iso: 'BJ',
    country_name: 'Bénin',
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '1.5 MB',
    download_url: '#',
    total_rows: 3200,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-006',
    filename: 'Collecte_Togo_08-03-2026',
    trigger_mode: 'Auto',
    type: 'Collecte',
    country_iso: 'TG',
    country_name: 'Togo',
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '1.1 MB',
    download_url: '#',
    total_rows: 2310,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-007',
    filename: 'Collecte_Niger_08-03-2026',
    trigger_mode: 'Auto',
    type: 'Collecte',
    country_iso: 'NE',
    country_name: 'Niger',
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '2.4 MB',
    download_url: '#',
    total_rows: 5012,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-008',
    filename: 'Transfert_Senegal_08-03-2026',
    trigger_mode: 'Auto',
    type: 'Transfert',
    country_iso: 'SN',
    country_name: 'Sénégal',
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'completed',
    file_size: '3.1 MB',
    download_url: '#',
    total_rows: 6440,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-009',
    filename: "Transfert_CotedIvoire_08-03-2026",
    trigger_mode: 'Auto',
    type: 'Transfert',
    country_iso: 'CI',
    country_name: "Côte d'Ivoire",
    start_date: '2026-03-08',
    end_date: '2026-03-08',
    format: 'XLSX',
    status: 'processing',
    file_size: '-',
    total_rows: 0,
    created_at: '2026-03-08T00:15:00',
  },
  {
    id: 'exp-010',
    filename: 'Transfert_Mali_07-03-2026',
    trigger_mode: 'Manuel',
    type: 'Transfert',
    country_iso: 'ML',
    country_name: 'Mali',
    start_date: '2026-03-01',
    end_date: '2026-03-07',
    format: 'XLSX',
    status: 'failed',
    file_size: '-',
    total_rows: 0,
    created_at: '2026-03-07T08:30:00',
  },
]

export const FLAG = FLAG_URL

export function getMockExports(filters: ExportFiltersPayload): ExportListResponse {
  let filtered = [...EXPORT_MOCK]

  if (filters.country && filters.country !== 'all') {
    filtered = filtered.filter((e) => e.country_iso === filters.country)
  }

  if (filters.type && filters.type !== 'all') {
    filtered = filtered.filter((e) => e.type === filters.type)
  }

  if (filters.startDate) {
    filtered = filtered.filter((e) => new Date(e.start_date) >= filters.startDate!)
  }

  if (filters.endDate) {
    filtered = filtered.filter((e) => new Date(e.end_date) <= filters.endDate!)
  }

  const { page, limit } = filters.pagination
  const start = (page - 1) * limit
  const paginated = filtered.slice(start, start + limit)

  return {
    items: paginated,
    total: filtered.length,
    page,
    limit,
  }
}
