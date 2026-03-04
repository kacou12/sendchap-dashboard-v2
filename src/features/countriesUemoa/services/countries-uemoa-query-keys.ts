import type { CountriesUemoaFilters } from './countries-uemoa-type'

export const countriesUemoaQueryKeys = {
  all: ['countries-uemoa'] as const,
  filters: (filters: CountriesUemoaFilters) => ['countries-uemoa', 'filters', { ...filters }] as const,
  detail: (id: string) => ['countries-uemoa', 'detail', id] as const,
}
