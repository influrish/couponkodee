/** Turns sheet rows into records to create. Pure: the caller does the database work. */
import { COUNTRIES } from "../countries-data"
import { type CsvRow } from "./csv"
import { CATEGORIES, REQUIRED, ROW_TYPES, type RowType } from "./types"

export interface ImportStore {
  /** Empty until a store from the same file has been saved */
  id: string
  name: string
  slug: string
  affiliateUrl?: string | null
  countries?: string[] | null
}

export interface ImportContext {
  stores: ImportStore[]
  /** Deal categories by slug */
  categoryIds: Record<string, string>
  /** Offers already saved, keyed with couponKey and dealKey */
  couponKeys: string[]
  dealKeys: string[]
}

export interface PlannedRow {
  line: number
  type: string
  label: string
  /** Name of the store the row belongs to */
  store: string
  storeSlug: string
  status: "new" | "exists" | "error"
  message?: string
  data?: Record<string, unknown>
  /** Deal picture still to be downloaded */
  imageLink?: string
}

const REGIONS = COUNTRIES.map((c) => c.code).filter((code) => code !== "GLOBAL")

export const couponKey = (storeSlug: string, code: string) => `${storeSlug}::${code}`.toLowerCase()
export const dealKey = (slug: string) => slug.toLowerCase()

export const toSlug = (value: string) =>
  value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

class RowError extends Error {}

function countriesOf(value: string | undefined): string[] {
  const codes = (value ?? "").toUpperCase().split(/[|;,\s]+/).filter(Boolean)
  if (codes.includes("ALL")) return REGIONS

  const unknown = codes.filter((code) => !REGIONS.includes(code))
  if (unknown.length) throw new RowError(`Unknown country ${unknown.join(", ")}. Use ${REGIONS.join(", ")} or ALL.`)
  return [...new Set(codes)]
}

function webAddress(value: string, column: string): string {
  if (!URL.canParse(value) || !/^https?:$/.test(new URL(value).protocol)) {
    throw new RowError(`${column} must be a full web address starting with https://`)
  }
  return value
}

const optionalAddress = (value: string | undefined, column: string) =>
  value ? webAddress(value, column) : undefined

function categoryOf(value: string): string {
  const category = value.toLowerCase()
  if (!(CATEGORIES as readonly string[]).includes(category)) {
    throw new RowError(`Unknown category "${value}". Use ${CATEGORIES.join(", ")}.`)
  }
  return category
}

function price(value: string, column: string): number {
  const amount = Number(value)
  if (!Number.isFinite(amount) || amount <= 0) throw new RowError(`${column} must be a number above 0, without symbols`)
  return amount
}

function expiry(value: string): string {
  const date = new Date(`${value}T23:59:59Z`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime()) || !date.toISOString().startsWith(value)) {
    throw new RowError("expires must be a real date written as YYYY-MM-DD")
  }
  return date.toISOString()
}

function sortOrder(value: string | undefined): number {
  const order = Number(value || 0)
  if (!Number.isInteger(order)) throw new RowError("sort_order must be a whole number")
  return order
}

const isYes = (value: string | undefined) => /^(yes|true|1)$/i.test(value ?? "")

function storeData(row: CsvRow) {
  const slug = toSlug(row.store_slug)
  if (!slug) throw new RowError("store_slug needs English letters or numbers")

  return {
    name: row.title,
    slug,
    category: categoryOf(row.category),
    countries: countriesOf(row.countries),
    affiliateUrl: webAddress(row.affiliate_link, "affiliate_link"),
    customLogoUrl: optionalAddress(row.image_link, "image_link"),
    description: row.description || `Coupons and deals for ${row.title}.`,
    initial: row.title.charAt(0).toUpperCase(),
    couponsCount: 0,
    hasCashback: false,
    isFeatured: isYes(row.featured),
    isPopular: isYes(row.popular),
    isVerified: isYes(row.verified),
    sortOrder: sortOrder(row.sort_order),
    isActive: true,
  }
}

/** An offer goes to the countries in the sheet, otherwise to its store's countries. */
function offerCountries(row: CsvRow, store: ImportStore) {
  const own = countriesOf(row.countries)
  return own.length ? own : (store.countries ?? [])
}

const offerLink = (row: CsvRow, store: ImportStore) =>
  webAddress(row.affiliate_link || store.affiliateUrl || "", "affiliate_link")

function couponData(row: CsvRow, store: ImportStore) {
  return {
    title: row.title,
    code: row.code,
    discount: row.discount,
    category: row.category ? categoryOf(row.category) : undefined,
    description: row.description || undefined,
    merchant: store.name,
    merchantSlug: store.slug,
    countries: offerCountries(row, store),
    affiliateUrl: offerLink(row, store),
    expiresAt: row.expires ? expiry(row.expires) : undefined,
    isFeatured: isYes(row.featured),
    isVerified: isYes(row.verified),
    sortOrder: sortOrder(row.sort_order),
    isActive: true,
  }
}

function dealData(row: CsvRow, store: ImportStore, context: ImportContext) {
  const originalPrice = price(row.original_price, "original_price")
  const currentPrice = price(row.current_price, "current_price")
  if (currentPrice > originalPrice) throw new RowError("current_price cannot be higher than original_price")

  const category = context.categoryIds[categoryOf(row.category)]
  if (!category) throw new RowError(`Add the "${row.category}" category in the admin first`)

  return {
    title: row.title,
    slug: toSlug(`${store.slug} ${row.title}`),
    category,
    brand: row.brand || undefined,
    merchant: store.slug,
    countries: offerCountries(row, store),
    affiliateUrl: offerLink(row, store),
    shortDescription: row.description || undefined,
    pricing: { originalPrice, currentPrice },
    status: {
      isActive: true,
      isFeatured: isYes(row.featured),
      isTrending: isYes(row.popular),
      isVerified: isYes(row.verified),
    },
  }
}

export function planImport(rows: CsvRow[], context: ImportContext): PlannedRow[] {
  const stores = new Map(context.stores.map((store) => [store.slug.toLowerCase(), store]))
  const brokenStores = new Set<string>()
  const couponKeys = new Set(context.couponKeys)
  const dealKeys = new Set(context.dealKeys)

  function plan(row: CsvRow, type: RowType, result: PlannedRow): PlannedRow {
    const missing = REQUIRED[type].filter((column) => !row[column])
    if (missing.length) throw new RowError(`Missing ${missing.join(", ")}`)

    if (type === "store") {
      const data = storeData(row)
      const existing = stores.get(data.slug)
      if (existing) {
        return { ...result, store: existing.name, status: "exists", message: "Already on the site. It will not be changed." }
      }
      stores.set(data.slug, { id: "", ...data })
      return { ...result, store: data.name, data }
    }

    const store = stores.get(result.storeSlug)
    if (!store) {
      throw new RowError(
        brokenStores.has(result.storeSlug)
          ? "Its store row has a problem. Fix the store first."
          : `No store "${row.store_slug}". Add a store row for it or check the spelling.`
      )
    }
    const planned = { ...result, store: store.name, storeSlug: store.slug }
    const repeat = { ...planned, status: "exists" as const, message: "Already added. It will not be changed." }

    if (type === "coupon") {
      const data = couponData(row, store)
      const key = couponKey(store.slug, data.code)
      if (couponKeys.has(key)) return repeat
      couponKeys.add(key)
      return { ...planned, data }
    }

    const data = dealData(row, store, context)
    const imageLink = optionalAddress(row.image_link, "image_link")
    if (dealKeys.has(dealKey(data.slug))) return repeat
    dealKeys.add(dealKey(data.slug))
    return { ...planned, data, imageLink }
  }

  const numbered = rows.map((row, index) => ({ row, type: (row.type ?? "").toLowerCase(), line: index + 2 }))
  // Stores first, so an offer may sit above its store in the sheet
  numbered.sort((a, b) => Number(b.type === "store") - Number(a.type === "store"))

  return numbered
    .map(({ row, type, line }) => {
      const storeSlug = toSlug(row.store_slug ?? "")
      const result: PlannedRow = { line, type, label: row.title || `Row ${line}`, store: "", storeSlug, status: "new" }
      try {
        if (!(ROW_TYPES as readonly string[]).includes(type)) throw new RowError("type must be store, coupon or deal")
        return plan(row, type as RowType, result)
      } catch (error) {
        if (!(error instanceof RowError)) throw error
        if (type === "store") brokenStores.add(storeSlug)
        return { ...result, status: "error" as const, message: error.message }
      }
    })
    .sort((a, b) => a.line - b.line)
}
