import { useQuery } from '@tanstack/vue-query'
import { computed, reactive, watch } from 'vue'
import { getMockExports } from '../mocks/export-mock'
import type { ExportFiltersPayload } from '../services/export-type'
import { exportQueryKeys } from '../services/export-query-keys'

export function useExportQuery() {
  const initialFilters: ExportFiltersPayload = {
    pagination: {
      page: 1,
      limit: 10,
    },
    country: undefined,
    startDate: undefined,
    endDate: undefined,
    type: undefined,
  }

  const filters = reactive<ExportFiltersPayload>({ ...initialFilters })

  const query = useQuery({
    queryKey: computed(() => exportQueryKeys.filters({ ...filters })),
    queryFn: () => Promise.resolve(getMockExports({ ...filters })),
  })

  watch(
    () => ({
      country: filters.country,
      startDate: filters.startDate,
      endDate: filters.endDate,
      type: filters.type,
    }),
    () => {
      filters.pagination.page = 1
    },
    { deep: true },
  )

  const nextPage = () => {
    filters.pagination.page += 1
  }

  const prevPage = () => {
    filters.pagination.page -= 1
  }

  const goToPage = (page: number) => {
    filters.pagination.page = page
  }

  return {
    ...query,
    filters,
    nextPage,
    prevPage,
    goToPage,
  }
}
