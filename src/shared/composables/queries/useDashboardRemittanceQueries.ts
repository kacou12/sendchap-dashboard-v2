import { getMidnightToday } from '@/shared/helpers/common.helpers'
import { dashboardQueryKeys } from '@/features/dashboard/services/dashboard-query-keys'
import { fetchFiltersDashboardRemittance } from '@/features/dashboard/services/dashboard-remittance-service'
import type { DashboardFiltersPayload } from '@/core/constants/global.type'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, reactive, watch } from 'vue'
import { useScopeStore } from '../useScope'

const { currentCountry: country } = storeToRefs(useCountryStore())

export function useDashBoardRemittanceFiltersQuery() {
  const { isEurope } = storeToRefs(useScopeStore())

  const initialFilters: DashboardFiltersPayload = {
    period: 'today',
    dates: [getMidnightToday(), new Date()],
  }

  const filters = reactive<DashboardFiltersPayload>({
    ...initialFilters,
  })

  const query = useQuery({
    gcTime: 0,
    enabled: computed(() => isEurope.value),

    queryKey: computed(() => {
      return dashboardQueryKeys.dashboardsRemittanceFilters({
        ...filters,
        country_id: country.value?.id,
      })
    }),

    queryFn: () => {
      return fetchFiltersDashboardRemittance({
        ...filters,
        country_id: country.value?.id,
      })
    },
  })

  // Si les filtres changent, on refetch
  watch(
    () => ({
      dates: filters.dates,
    }),
    () => {
      query.refetch()
    },
    { deep: true },
  )

  return {
    ...query,
    filters,
  }
}
