import type { StoreItem, StoreOffer } from "@/lib/stores-data"

export type OfferCategorySlug = StoreItem["category"]

/** Tab order and short labels for the "Offers By Category" section. */
export const OFFER_CATEGORIES: ReadonlyArray<{ slug: OfferCategorySlug; label: string }> = [
  { slug: "electronics", label: "Electronics" },
  { slug: "fashion", label: "Fashion" },
  { slug: "travel", label: "Travel" },
  { slug: "beauty", label: "Beauty" },
  { slug: "home", label: "Home & Kitchen" },
  { slug: "food", label: "Food" },
  { slug: "grocery", label: "Grocery" },
]

export interface CategoryOffer {
  id: string
  storeSlug: string
  merchant: string
  logoUrl?: string
  title: string
  description?: string
  code?: string
  discount: string
  type: StoreOffer["type"]
  affiliateUrl: string
  expiresAt?: string
  isVerified: boolean
}

export interface CategoryTab {
  slug: OfferCategorySlug
  label: string
  offers: CategoryOffer[]
  /** Offers available in the category before the per-tab cap. */
  total: number
}

interface BuildOptions {
  perTab: number
  hiddenCategories?: readonly string[]
  includeCashback: boolean
  now?: Date
}

function isLive(offer: StoreOffer, now: Date): boolean {
  if (!offer.expiresAt) return true
  const expiry = new Date(offer.expiresAt)
  return Number.isNaN(expiry.getTime()) || expiry.getTime() >= now.getTime()
}

/** Larger percentage first, so the strongest offer of a store leads. */
function discountWeight(offer: StoreOffer): number {
  const percent = offer.discount?.match(/(\d+(?:\.\d+)?)\s*%/)
  return percent ? Number(percent[1]) : 0
}

function toCategoryOffer(store: StoreItem, offer: StoreOffer): CategoryOffer {
  return {
    id: `${store.slug}-${offer.id}`,
    storeSlug: store.slug,
    merchant: store.name,
    logoUrl: store.logoUrl,
    title: offer.title,
    description: offer.description,
    code: offer.code?.trim() || undefined,
    discount: offer.discount,
    type: offer.type,
    affiliateUrl: offer.affiliateUrl || store.affiliateUrl,
    expiresAt: offer.expiresAt,
    isVerified: offer.isVerified,
  }
}

/**
 * Groups live offers by their store's category. Each tab alternates between
 * stores (best offer of every store first) so one brand never fills the row.
 * Categories with no offers, or hidden in the CMS, are left out.
 */
export function buildCategoryTabs(
  stores: readonly StoreItem[],
  getOffers: (store: StoreItem) => StoreOffer[],
  { perTab, hiddenCategories = [], includeCashback, now = new Date() }: BuildOptions,
): CategoryTab[] {
  const tabs: CategoryTab[] = []

  for (const { slug, label } of OFFER_CATEGORIES) {
    if (hiddenCategories.includes(slug)) continue

    const perStore = stores
      .filter((store) => store.category === slug)
      .map((store) =>
        getOffers(store)
          .filter((offer) => isLive(offer, now))
          .filter((offer) => includeCashback || (offer.type !== "cashback" && !/cashback/i.test(offer.title)))
          .sort((a, b) => discountWeight(b) - discountWeight(a))
          .map((offer) => toCategoryOffer(store, offer)),
      )
      .filter((offers) => offers.length > 0)

    const ordered: CategoryOffer[] = []
    for (let round = 0; perStore.some((offers) => offers.length > round); round += 1) {
      for (const offers of perStore) {
        if (offers[round]) ordered.push(offers[round])
      }
    }

    if (ordered.length > 0) tabs.push({ slug, label, offers: ordered.slice(0, perTab), total: ordered.length })
  }

  return tabs
}

/** "UPTO 80% OFF" style badge, or null when the offer has no usable discount text. */
export function formatOfferBadge(discount?: string): string | null {
  const text = discount?.trim()
  if (!text || /^(deal|coupon|code|verified offer)$/i.test(text)) return null
  const withOff = /off|cashback|bogo|free/i.test(text) ? text : `${text} OFF`
  return /^(up ?to|flat|extra|min)/i.test(withOff) ? withOff.toUpperCase() : `UPTO ${withOff}`.toUpperCase()
}

/** "10 Dec 2026" for India and UK style regions, "Dec 10, 2026" otherwise. Fixed to UTC so server and browser agree. */
export function formatValidTill(isoDate: string | undefined, countryCode: string): string | null {
  if (!isoDate) return null
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return null
  const dayFirst = countryCode === "IN" || countryCode === "GB" || countryCode === "AU"
  return new Intl.DateTimeFormat(dayFirst ? "en-GB" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}
