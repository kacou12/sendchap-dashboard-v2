import type { DashboardFiltersPayload } from '@/core/constants/global.type'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useScopeStore } from '@/shared/composables/useScope'
import { getMidnightToday } from '@/shared/helpers/common.helpers'
import { useQuery } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { computed, reactive, watch } from 'vue'
import { dashboardQueryKeys } from '../services/dashboard-query-keys'
import { fetchFiltersDashboard } from '../services/dashboard-service'

const { currentCountry: country } = storeToRefs(useCountryStore())
export function useDashBoardFiltersQuery() {
  const { isEurope } = storeToRefs(useScopeStore())
  const initialFilters: DashboardFiltersPayload = {
    period: 'today',
    dates: [getMidnightToday(), new Date()],
  }

  const filters = reactive<DashboardFiltersPayload>({
    ...initialFilters,
  })
  console.log('filters', isEurope.value)

  const query = useQuery({
    gcTime: 0,
    // enabled: false,

    enabled: computed(() => (isEurope.value ? false : undefined)),

    queryKey: computed(() => {
      console.log('filters', isEurope.value)
      return dashboardQueryKeys.dashboardsFilters({
        ...filters,
        country_id: country.value?.id,
        // country_code: country.value?.code,
        // country_code: 'CI',
      })
    }),

    queryFn: () => {
      return fetchFiltersDashboard({
        ...filters,
        // country_code: country.value?.iso_code,
        country_id: country.value?.id,
        // country_code: 'CI',
      })
    },
  })
  // si les autres filtre a part la page change , on reset la page courante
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
