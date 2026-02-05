import type { UserFiltersPayload } from '@/services/global.type'
import { defineStore, storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCountryStore } from './useCountryStore'
import { AppRoute } from '@/core/constants/app-route'

const { currentCountry: country, country_iso_code } = storeToRefs(useCountryStore())

type UserRemittanceFiltersPayload = UserFiltersPayload & { country_filter?: string }

const initialFilters: UserRemittanceFiltersPayload = {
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
  country_filter: undefined,
}

export const useUserRemittanceFiltersStore = defineStore('usersremittancefilters', () => {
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
  const country_filter = ref(initialFilters.country_filter)

  const route = useRoute()

  watch(
    () => country_iso_code.value,
    (n, o) => {
      country_id.value = country.value!.id
    },
  )

  watch(
    () => route.name,
    (n, o) => {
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
        country_id.value != initialFilters.country_id ||
        country_filter.value != initialFilters.country_filter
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
        country_filter.value = initialFilters.country_filter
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
    country_filter,
  }
})
