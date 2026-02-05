import type { TransactionFiltersPayload } from '@/services/global.type'
import { defineStore, storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCountryStore } from './useCountryStore'

const { currentCountry: country } = storeToRefs(useCountryStore())

const initialFilters: TransactionFiltersPayload = {
  query: undefined,
  pagination: {
    limit: 10,
    page: 1,
    order: 'created_at',
    direction: 'desc',
  },
  payer_country_iso_code: country.value?.iso_code as 'BJ' | 'SN' | 'TG' | 'ML' | 'CI' | 'BF', // obligatoire
  beneficiary_country_iso_code: undefined,
  //payment_status: 'Successful',
  //transfer_status: 'Pending',
  //status: 'Pending',
  state: 'Waiting',
  type: 'trensfert_argent',
  payer_provider_id: undefined,
  beneficiary_provider_id: undefined,
  start_date: undefined,
  end_date: undefined,
}

export const useTransactionInPendingWithSuccessWithdrawalFiltersStore = defineStore(
  'transactionInPendingWithSuccessWithdrawalFilters',
  () => {
    // Filtres simples
    const query = ref(initialFilters.query)
    const payment_status = ref(initialFilters.payment_status)
    const transfer_status = ref(initialFilters.transfer_status)
    const status = ref(initialFilters.status)
    const type = ref(initialFilters.type)
    const payer_provider_id = ref(initialFilters.payer_provider_id)
    const beneficiary_provider_id = ref(initialFilters.beneficiary_provider_id)
    const beneficiary_country_iso_code = ref(initialFilters.beneficiary_country_iso_code)
    // Dates
    const start_date = ref(initialFilters.start_date)
    const end_date = ref(initialFilters.end_date)

    // Pagination
    const page = ref(initialFilters.pagination.page)
    const limit = ref(initialFilters.pagination.limit)
    const order = ref(initialFilters.pagination.order)
    const state = ref(initialFilters.state)
    const direction = ref(initialFilters.pagination.direction)

    // Pays du payer (obligatoire, lié au country store)
    const payer_country_iso_code = ref(initialFilters.payer_country_iso_code)
    const route = useRoute()

    watch(
      () => route.name,
      () => {
        const hasChanges =
          query.value !== initialFilters.query ||
          payment_status.value !== initialFilters.payment_status ||
          transfer_status.value !== initialFilters.transfer_status ||
          state.value !== initialFilters.state ||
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
          state.value = initialFilters.state
          payer_provider_id.value = initialFilters.payer_provider_id
          beneficiary_provider_id.value = initialFilters.beneficiary_provider_id
          beneficiary_country_iso_code.value = initialFilters.beneficiary_country_iso_code
          // Dates
          start_date.value = initialFilters.start_date
          end_date.value = initialFilters.end_date

          page.value = initialFilters.pagination.page
          limit.value = initialFilters.pagination.limit
          order.value = initialFilters.pagination.order
          direction.value = initialFilters.pagination.direction
          payer_country_iso_code.value = initialFilters.payer_country_iso_code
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
      start_date,
      end_date,

      // Pagination
      page,
      limit,
      order,
      direction,
      state,

      // Pays
      payer_country_iso_code,
      get payload(): TransactionFiltersPayload {
        return {
          query: query.value,
          pagination: {
            page: page.value,
            limit: limit.value,
            order: order.value,
            direction: direction.value,
          },
          state: state.value,
          start_date: start_date.value,
          end_date: end_date.value,
          payer_country_iso_code: payer_country_iso_code.value,
          beneficiary_country_iso_code: beneficiary_country_iso_code.value,
          payment_status: payment_status.value,
          transfer_status: transfer_status.value,
          status: status.value,
          type: type.value,
          payer_provider_id: payer_provider_id.value,
          beneficiary_provider_id: beneficiary_provider_id.value,
        }
      },
    }
  },
)
