import type { GiftCardFiltersPayload, TransactionFiltersPayload } from '@/services/global.type'
import { defineStore, storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCountryStore } from './useCountryStore'
import { getMidnightToday } from '@/myUtils'
import { AppRoute } from '@/core/constants/app-route'

const { currentCountry: country, country_iso_code } = storeToRefs(useCountryStore())

const startDate = () => {
  const date = getMidnightToday()
  date.setHours(0, 0, 0, 0)
  return date.toISOString()
}

const endDate = () => {
  const date = new Date()
  date.setHours(23, 59, 59, 59)
  return date.toISOString()
}

const initialFilters: GiftCardFiltersPayload = {
  query: undefined,
  pagination: {
    limit: 10,
    page: 1,
    order: 'created_at',
    direction: 'desc',
  },
  payer_country_iso_code: country.value?.iso_code as 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF', // obligatoire
  beneficiary_country_iso_code: undefined,
  payment_status: undefined,
  transfer_status: undefined,
  status: undefined,
  type: 'giftcard',
  payer_provider_id: undefined,
  beneficiary_provider_id: undefined,
  start_date: startDate(),
  end_date: endDate(),
}

export const useGiftCardFiltersStore = defineStore('GiftCardFilters', () => {
  // Filtres simples
  const query = ref(initialFilters.query)
  const payment_status = ref(initialFilters.payment_status)
  const transfer_status = ref(initialFilters.transfer_status)
  const status = ref(initialFilters.status)
  const type = ref(initialFilters.type)
  const payer_provider_id = ref(initialFilters.payer_provider_id)
  const beneficiary_provider_id = ref(initialFilters.beneficiary_provider_id)
  const beneficiary_country_iso_code = ref(initialFilters.beneficiary_country_iso_code)
  // Pagination
  const page = ref(initialFilters.pagination.page)
  const limit = ref(initialFilters.pagination.limit)
  const order = ref(initialFilters.pagination.order)
  const direction = ref(initialFilters.pagination.direction)
  // Dates
  const start_date = ref(initialFilters.start_date)
  const end_date = ref(initialFilters.end_date)

  // Pays du payer (obligatoire, lié au country store)
  const payer_country_iso_code = ref(initialFilters.payer_country_iso_code)
  const route = useRoute()

  watch(
    () => country_iso_code.value,
    (newCountryIsoCode) => {
      if (route.name == AppRoute.GIFT_CARD_MANAGEMENT.name) {
        payer_country_iso_code.value = newCountryIsoCode as 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF'
      }
    },
  )

  watch(
    () => route.name,
    () => {
      const hasChanges =
        query.value !== initialFilters.query ||
        payment_status.value !== initialFilters.payment_status ||
        transfer_status.value !== initialFilters.transfer_status ||
        status.value !== initialFilters.status ||
        type.value !== initialFilters.type ||
        payer_provider_id.value !== initialFilters.payer_provider_id ||
        beneficiary_provider_id.value !== initialFilters.beneficiary_provider_id ||
        beneficiary_country_iso_code.value !== initialFilters.beneficiary_country_iso_code ||
        page.value !== initialFilters.pagination.page ||
        limit.value !== initialFilters.pagination.limit ||
        order.value !== initialFilters.pagination.order ||
        direction.value !== initialFilters.pagination.direction ||
        payer_country_iso_code.value !== initialFilters.payer_country_iso_code ||
        start_date.value !== initialFilters.start_date ||
        end_date.value !== initialFilters.end_date

      if (hasChanges) {
        query.value = initialFilters.query
        payment_status.value = initialFilters.payment_status
        transfer_status.value = initialFilters.transfer_status
        status.value = initialFilters.status
        type.value = initialFilters.type
        payer_provider_id.value = initialFilters.payer_provider_id
        beneficiary_provider_id.value = initialFilters.beneficiary_provider_id
        beneficiary_country_iso_code.value = initialFilters.beneficiary_country_iso_code

        page.value = initialFilters.pagination.page
        limit.value = initialFilters.pagination.limit
        order.value = initialFilters.pagination.order
        direction.value = initialFilters.pagination.direction
        payer_country_iso_code.value = initialFilters.payer_country_iso_code
        start_date.value = initialFilters.start_date
        end_date.value = initialFilters.end_date
      }
    },
  )

  return {
    // Filtres recherche
    query,
    payment_status,
    transfer_status,
    status,
    type,
    payer_provider_id,
    beneficiary_provider_id,
    beneficiary_country_iso_code,

    // Pagination
    page,
    limit,
    order,
    direction,
    // Dates
    start_date,
    end_date,

    // Pays
    payer_country_iso_code,
    get payload(): GiftCardFiltersPayload {
      return {
        query: query.value,
        pagination: {
          page: page.value,
          limit: limit.value,
          order: order.value,
          direction: direction.value,
        },
        payer_country_iso_code: payer_country_iso_code.value,
        beneficiary_country_iso_code: beneficiary_country_iso_code.value,
        payment_status: payment_status.value,
        transfer_status: transfer_status.value,
        status: status.value,
        type: type.value,
        payer_provider_id: payer_provider_id.value,
        beneficiary_provider_id: beneficiary_provider_id.value,
        start_date: start_date.value,
        end_date: end_date.value,
      }
    },
  }
})
