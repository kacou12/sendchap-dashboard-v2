export interface GetGiftCardStatsResponse {
  /**
   * Total number of transactions
   */
  total_transactions: number;
  /**
   * Total amount of all transactions
   */
  total_amount: number;
  /**
   * Brand statistics
   */
  brands: BrandStatsResponse[];
  [k: string]: any;
}
export interface BrandStatsResponse {
  /**
   * Name of the giftcard brand
   */
  name: string;
  /**
   * Total number of transactions for this brand
   */
  total_transactions: number;
  /**
   * Total amount of transactions for this brand
   */
  total_amount: number;
  [k: string]: any;
}

export interface GetGiftcardMobileResponse {
  /**
   * List of giftcard stocks available for mobile
   */
  giftcards: ValideStocks[];
  [k: string]: any;
}
export interface ValideStocks {
  /**
   * Giftcard brand
   */
  brand: string;
  /**
   * Brand image URL
   */
  imageUrl: string;
  /**
   * Brand description
   */
  description: string;
  /**
   * SKUs available for the brand
   */
  skus: Stock[];
  [k: string]: any;
}
export interface Stock {
  /**
   * Country name
   */
  country: string;
  /**
   * Stock available per product for this country
   */
  countryStock: CountryStock[];
  [k: string]: any;
}
export interface CountryStock {
  /**
   * Product name
   */
  product: string;
  /**
   * Purchase price
   */
  purchasePrice: number;
  /**
   * Price expressed in CFA
   */
  priceInCfa: number;
  /**
   * Validity in months
   */
  months?: string;
  /**
   * Price expressed in EUR
   */
  priceInEuro?: number;
  [k: string]: any;
}

export interface GetGiftcardResponse {
  /**
   * List of giftcards
   */
  giftcards: GiftcardDetail[];
  metadata: GiftcardMetadata;
  [k: string]: any;
}
export interface GiftcardDetail {
  /**
   * Giftcard id
   */
  id: string;
  /**
   * Giftcard custom sendchap id
   */
  x_id: string;
  /**
   * Giftcard brand
   */
  brand: string;
  /**
   * Giftcard image URL
   */
  image_url: string;
  /**
   * Giftcard product
   */
  product: string;
  /**
   * Giftcard price in CFA
   */
  price_in_cfa: number;
  /**
   * Order reference
   */
  order_reference?: string;
  /**
   * Giftcard code
   */
  code?: string;
  /**
   * Giftcard serial
   */
  serial?: string;
  /**
   * Created at
   */
  created_at: string;
  buyer: GiftcardBuyerDetail;
  [k: string]: any;
}
/**
 * Giftcard buyer
 */
export interface GiftcardBuyerDetail {
  /**
   * Buyer id
   */
  id: string;
  /**
   * Buyer firstname
   */
  firstname: string;
  /**
   * Buyer lastname
   */
  lastname: string;
  /**
   * Buyer phone number (digits only)
   */
  phone: string;
  [k: string]: any;
}
/**
 * Giftcard metadata
 */
export interface GiftcardMetadata {
  /**
   * The current page number
   */
  currentPage?: number;
  /**
   * The highest page number you can ask for
   */
  maxPage?: number;
  /**
   * The total number of objects
   */
  count?: number;
  /**
   * The number of items per page
   */
  itemsPerPage?: number;
  [k: string]: any;
}

export interface PostCreateGiftcard {
  /**
   * Giftcard brand
   */
  brand: string;
  /**
   * Giftcard image URL
   */
  image_url: string;
  /**
   * Giftcard product
   */
  product: string;
  /**
   * Giftcard purchase price
   */
  purchase_price: number;
  /**
   * Giftcard price in CFA
   */
  price_in_cfa: number;
  [k: string]: any;
}

