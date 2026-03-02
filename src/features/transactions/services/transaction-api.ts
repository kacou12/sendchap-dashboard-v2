import { Http } from '@/core/config/http'
import { TransactionRoutesApi } from './transaction-constants'
import type { TransactionFiltersPayload } from '@/core/constants/global.type'
import type { PostSearchTransactionResponseWeb } from '@/shared/types/transaction.types'

export async function fetchFilterTransactionsApi(
  payload: TransactionFiltersPayload,
): Promise<SuccessResponse<PostSearchTransactionResponseWeb> | undefined> {
  const result = await Http.post<SuccessResponse<PostSearchTransactionResponseWeb>>(
    TransactionRoutesApi.filter,
    payload,
  )
  return result
}
