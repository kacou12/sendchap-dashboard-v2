import type { UserVerificationFiltersPayload } from '@/services/global.type'
import { defineStore, storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import { useCountryStore } from './useCountryStore'
import { getMidnightToday } from '@/myUtils'
import { AppRoute } from '@/core/constants/app-route'

const { currentCountry: country, country_iso_code } = storeToRefs(useCountryStore())

const initialFilters: UserVerificationFiltersPayload = {
  query: undefined,
  pagination: {
    limit: 10,
    page: 1,
    order: 'created_at',
    direction: 'desc',
  },
  country_id: country.value!.id,
  start_date: getMidnightToday().toISOString(),
  end_date: new Date().toISOString(),
  status: undefined,
  document_type: undefined,
}

export const useUsersVerificationFiltersStore = defineStore('userVerificationfilters', () => {
  // Filtres de recherche
  const query = ref(initialFilters.query)
  const status = ref(initialFilters.status)
  const document_type = ref(initialFilters.document_type)

  // Dates (on garde en string ISO pour l'API, mais tu peux les manipuler en Date dans le composant si besoin)
  const start_date = ref(initialFilters.start_date)
  const end_date = ref(initialFilters.end_date)

  // Pagination
  const page = ref(initialFilters.pagination.page)
  const limit = ref(initialFilters.pagination.limit)
  const order = ref(initialFilters.pagination.order)
  const direction = ref(initialFilters.pagination.direction)

  // Pays courant
  const country_id = ref(initialFilters.country_id)

  const route = useRoute()

  watch(
    () => country_iso_code.value,
    () => {
      if (route.name == AppRoute.USERS_VERIFICATION.name) {
        country_id.value = country.value!.id
      }
    },
  )

  watch(
    () => route.name,
    () => {
      const hasChanges =
        query.value !== initialFilters.query ||
        status.value !== initialFilters.status ||
        document_type.value !== initialFilters.document_type ||
        start_date.value !== initialFilters.start_date ||
        end_date.value !== initialFilters.end_date ||
        page.value !== initialFilters.pagination.page ||
        limit.value !== initialFilters.pagination.limit ||
        order.value !== initialFilters.pagination.order ||
        direction.value !== initialFilters.pagination.direction ||
        country_id.value !== initialFilters.country_id

      if (hasChanges) {
        query.value = initialFilters.query
        status.value = initialFilters.status
        document_type.value = initialFilters.document_type
        start_date.value = initialFilters.start_date
        end_date.value = initialFilters.end_date

        page.value = initialFilters.pagination.page
        limit.value = initialFilters.pagination.limit
        order.value = initialFilters.pagination.order
        direction.value = initialFilters.pagination.direction
        country_id.value = initialFilters.country_id
      }
    },
  )

  return {
    // Filtres
    query,
    status,
    document_type,
    start_date,
    end_date,

    // Pagination
    page,
    limit,
    order,
    direction,

    // Pays
    country_id,

    // Helper pour avoir directement le payload prêt à envoyer
    get payload(): UserVerificationFiltersPayload {
      return {
        query: query.value,
        pagination: {
          page: page.value,
          limit: limit.value,
          order: order.value,
          direction: direction.value,
        },
        country_id: country_id.value,
        start_date: start_date.value,
        end_date: end_date.value,
        status: status.value,
        document_type: document_type.value,
      }
    },
  }
})
