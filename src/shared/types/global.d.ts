import type { HttpStatusCode } from 'axios'

export {}

declare global {
  type SuccessResponse<T = any> = {
    data?: T
    msg?: string
    code?: HttpStatusCode
  }

  type ErrorResponse = {
    data: string
    msg?: string
    code?: HttpStatusCode
  }

  type PaginationResponse<T = any> = {
    items: Array<T>
    total: number
    has_next: boolean
  }

  type PaginationWithMetaDataV1Response<T = any> = {
    items: Array<T>
    metadata: MetadataV1
  }
  type PaginationWithoutMetaDataV1Response<T = any> = {
    items: Array<T>
  }

  type MetadataV1 = {
    /**
     * The current page number
     */
    currentPage: number
    /**
     * The highest page number you can ask for
     */
    maxPage: number
    /**
     * The total number of objects
     */
    count?: number
    /**
     * The number of items per page
     */
    itemsPerPage: number
  }
}
