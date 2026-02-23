import type { UserFiltersPayload } from '@/core/constants/global.type'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'

import { defineStore, storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

export const useUserFiltersStore = defineStore('usersfilters', () => {
  const { currentCountry: country, country_iso_code } = storeToRefs(useCountryStore())
  const initialFilters: UserFiltersPayload = {
    query: undefined,
    active: undefined,
    has_pin: undefined,
    profile_completed: undefined,
    phone_verified: undefined,
    pagination: {
      limit: 10,
      page: 1,
      order: 'created_at',
      direction: 'desc',
    },
    country_id: country.value!.id,
  }
  const query = ref(initialFilters.query)
  const active = ref(initialFilters.active)
  const has_pin = ref(initialFilters.has_pin)
  const profile_completed = ref(initialFilters.profile_completed)
  const phone_verified = ref(initialFilters.phone_verified)
  const page = ref(initialFilters.pagination.page)
  const limit = ref(initialFilters.pagination.limit)
  const order = ref(initialFilters.pagination.order)
  const direction = ref(initialFilters.pagination.direction)
  const country_id = ref(initialFilters.country_id)

  const route = useRoute()

  watch(
    () => country_iso_code.value,
    () => {
      // if (route.name == AppRoute.RECENT_TRANSACTIONS_USER.name) {
      //   country_id.value = country.value!.id
      // }
    },
  )

  watch(
    () => route.name,
    () => {
      if (
        query.value != initialFilters.query ||
        active.value != initialFilters.active ||
        has_pin.value != initialFilters.has_pin ||
        profile_completed.value != initialFilters.profile_completed ||
        phone_verified.value != initialFilters.phone_verified ||
        page.value != initialFilters.pagination.page ||
        limit.value != initialFilters.pagination.limit ||
        order.value != initialFilters.pagination.order ||
        direction.value != initialFilters.pagination.direction ||
        country_id.value != initialFilters.country_id
      ) {
        query.value = initialFilters.query
        active.value = initialFilters.active
        has_pin.value = initialFilters.has_pin
        profile_completed.value = initialFilters.profile_completed
        phone_verified.value = initialFilters.phone_verified
        page.value = initialFilters.pagination.page
        limit.value = initialFilters.pagination.limit
        order.value = initialFilters.pagination.order
        direction.value = initialFilters.pagination.direction
        country_id.value = initialFilters.country_id
      }
    },
  )

  return {
    page,
    query,
    active,
    phone_verified,
    has_pin,
    profile_completed,
    limit,
    order,
    direction,
    country_id,
  }
})
