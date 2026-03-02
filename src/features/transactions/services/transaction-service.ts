import type { TransactionFiltersPayload } from '@/core/constants/global.type'
import type { PostSearchTransactionResponseWeb } from '@/shared/types/transaction.types'
import { fetchFilterTransactionsApi } from './transaction-api'

export async function fetchFilterTransactions(
  payload: TransactionFiltersPayload,
): Promise<PostSearchTransactionResponseWeb | undefined> {
  try {
    const res = await fetchFilterTransactionsApi(payload)
    return res?.data
  } catch (error: any) {
    throw Error(error.response.data.message)
  }
}
