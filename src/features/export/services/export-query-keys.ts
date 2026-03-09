import type { ExportFiltersPayload } from './export-type'

export const exportQueryKeys = {
  all: ['exports'] as const,
  filters: (filters: ExportFiltersPayload) => ['exports', 'filters', filters] as const,
}
