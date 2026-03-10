import { ref, computed } from 'vue'
import {
  savingsAccountClientsMock,
  savingsAccountStatsMock,
  savingsAccountTypesMock,
} from '../mocks/savings-account.mock'
import type { SavingsAccountClient, SavingsAccountType } from '../services/savings-account-type'

export interface SavingsFilters {
  query: string
  status: string
  type_id: string
  country: string
  page: number
  limit: number
}

export function useSavingsAccountQueries() {
  const filters = ref<SavingsFilters>({
    query: '',
    status: 'all',
    type_id: 'all',
    country: 'all',
    page: 1,
    limit: 10,
  })

  const isFetching = ref(false)

  const filteredItems = computed(() => {
    let items = savingsAccountClientsMock.items

    if (filters.value.query) {
      const q = filters.value.query.toLowerCase()
      items = items.filter(
        (c) =>
          c.user.firstname.toLowerCase().includes(q) ||
          c.user.lastname.toLowerCase().includes(q) ||
          c.user.phone.includes(q) ||
          c.coffre_id.toLowerCase().includes(q),
      )
    }

    if (filters.value.status !== 'all') {
      items = items.filter((c) => c.status === filters.value.status)
    }

    if (filters.value.type_id !== 'all') {
      items = items.filter((c) => c.type.id === filters.value.type_id)
    }

    if (filters.value.country !== 'all') {
      items = items.filter((c) => c.user.country.id === filters.value.country)
    }

    return items
  })

  const data = computed(() => ({
    items: filteredItems.value,
    metadata: {
      ...savingsAccountClientsMock.metadata,
      count: filteredItems.value.length,
    },
  }))

  const stats = computed(() => savingsAccountStatsMock)
  const types = computed(() => savingsAccountTypesMock)

  return { data, stats, types, filters, isFetching }
}

export function useSavingsAccountTypeMutations() {
  const isSaving = ref(false)

  const updateType = async (type: Partial<SavingsAccountType> & { id: string }) => {
    isSaving.value = true
    await new Promise((r) => setTimeout(r, 500))
    isSaving.value = false
  }

  const toggleType = async (typeId: string, active: boolean) => {
    isSaving.value = true
    await new Promise((r) => setTimeout(r, 300))
    isSaving.value = false
  }

  return { updateType, toggleType, isSaving }
}

export function useSavingsAccountMutations() {
  const isCreating = ref(false)
  const isSuspending = ref(false)

  const createAccount = async (payload: {
    user_id: string
    type_id: string
    amount: number
  }) => {
    isCreating.value = true
    await new Promise((r) => setTimeout(r, 600))
    isCreating.value = false
  }

  const suspendAccount = async (coffreId: string) => {
    isSuspending.value = true
    await new Promise((r) => setTimeout(r, 400))
    isSuspending.value = false
  }

  return { createAccount, suspendAccount, isCreating, isSuspending }
}
