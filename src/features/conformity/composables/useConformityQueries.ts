import { useQuery } from '@tanstack/vue-query'
import { computed, reactive, watch } from 'vue'
import { getMockKycVerifications, getMockAmlAlerts } from '../mocks/conformity.mock'
import { conformityQueryKeys } from '../services/conformity-query-keys'
import type { KycFiltersPayload, AmlFiltersPayload } from '../services/conformity-type'

export function useKycQuery() {
  const initialFilters: KycFiltersPayload = {
    query: undefined,
    status: undefined,
    pagination: { page: 1, limit: 10 },
  }

  const filters = reactive<KycFiltersPayload>({ ...initialFilters })

  const query = useQuery({
    queryKey: computed(() => conformityQueryKeys.kycFilters({ ...filters })),
    queryFn: () => Promise.resolve(getMockKycVerifications({ ...filters })),
  })

  watch(
    () => ({ query: filters.query, status: filters.status }),
    () => { filters.pagination.page = 1 },
    { deep: true },
  )

  const nextPage = () => { filters.pagination.page += 1 }
  const prevPage = () => { filters.pagination.page -= 1 }
  const goToPage = (page: number) => { filters.pagination.page = page }

  return { ...query, filters, nextPage, prevPage, goToPage }
}

export function useAmlQuery() {
  const initialFilters: AmlFiltersPayload = {
    query: undefined,
    severity: undefined,
    pagination: { page: 1, limit: 10 },
  }

  const filters = reactive<AmlFiltersPayload>({ ...initialFilters })

  const query = useQuery({
    queryKey: computed(() => conformityQueryKeys.amlFilters({ ...filters })),
    queryFn: () => Promise.resolve(getMockAmlAlerts({ ...filters })),
  })

  watch(
    () => ({ query: filters.query, severity: filters.severity }),
    () => { filters.pagination.page = 1 },
    { deep: true },
  )

  const nextPage = () => { filters.pagination.page += 1 }
  const prevPage = () => { filters.pagination.page -= 1 }
  const goToPage = (page: number) => { filters.pagination.page = page }

  return { ...query, filters, nextPage, prevPage, goToPage }
}
