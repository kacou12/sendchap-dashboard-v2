export type ExportType = 'Collecte' | 'Transfert'
export type ExportStatus = 'completed' | 'failed' | 'processing'
export type ExportTriggerMode = 'Auto' | 'Manuel'

export interface ExportLine {
  id: string
  filename: string
  trigger_mode: ExportTriggerMode
  type: ExportType
  country_iso: string
  country_name: string
  start_date: string
  end_date: string
  format: string
  status: ExportStatus
  file_size: string
  download_url?: string
  total_rows: number
  created_at: string
}

export type ExportListResponse = {
  items: ExportLine[]
  total: number
  page: number
  limit: number
}

export type ExportFiltersPayload = {
  pagination: {
    page: number
    limit: number
  }
  country?: string
  startDate?: Date
  endDate?: Date
  type?: string
}
