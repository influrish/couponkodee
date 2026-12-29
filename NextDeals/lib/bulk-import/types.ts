/** One sheet holds stores and their offers; `store_slug` links each offer to its store. */
export const ROW_TYPES = ["store", "coupon", "deal"] as const
export type RowType = (typeof ROW_TYPES)[number]

export const MAX_ROWS = 500
export const MAX_FILE_BYTES = 1_000_000

export const CATEGORIES = ["fashion", "electronics", "food", "travel", "beauty", "home", "grocery"] as const

export const REQUIRED: Record<RowType, string[]> = {
  store: ["store_slug", "title", "category", "countries", "affiliate_link"],
  coupon: ["store_slug", "title", "code", "discount"],
  deal: ["store_slug", "title", "category", "original_price", "current_price"],
}

/** Columns every file needs; the others may be left out. */
export const FILE_COLUMNS = ["store_slug", "type", "title"]

export const SAMPLE_FILE = "/bulk-upload-sample.xlsx"
