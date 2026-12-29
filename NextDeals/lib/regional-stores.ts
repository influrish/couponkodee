/**
 * International e-commerce brands used to top up regions with few stores.
 * Stores only: offers and codes are added by the team in the admin.
 */
import { getStoreCountries } from "./countries-data"

const ALL = ["US", "UK", "CA", "AU", "AE", "SG", "DE"]

interface Brand {
  name: string
  key: string
  category: "fashion" | "electronics" | "travel" | "beauty" | "home"
  url: string
  logo: string
  countries: string[]
}

const BRANDS: Brand[] = [
  { name: "IKEA", key: "ikea", category: "home", url: "https://www.ikea.com/", logo: "ikea.svg", countries: ALL },
  { name: "H&M", key: "hm", category: "fashion", url: "https://www.hm.com/", logo: "hm.svg", countries: ALL },
  { name: "Samsung", key: "samsung", category: "electronics", url: "https://www.samsung.com/", logo: "samsung.svg", countries: ALL },
  { name: "Apple", key: "apple", category: "electronics", url: "https://www.apple.com/", logo: "apple.svg", countries: ALL },
  { name: "Nike", key: "nike", category: "fashion", url: "https://www.nike.com/", logo: "nike.svg", countries: ALL },
  { name: "Puma", key: "puma", category: "fashion", url: "https://www.puma.com/", logo: "puma.svg", countries: ALL },
  { name: "ASOS", key: "asos", category: "fashion", url: "https://www.asos.com/", logo: "asos.svg", countries: ALL },
  { name: "Sephora", key: "sephora", category: "beauty", url: "https://www.sephora.com/", logo: "sephora.svg", countries: ALL },
  { name: "Dell", key: "dell", category: "electronics", url: "https://www.dell.com/", logo: "dell.svg", countries: ALL },
  { name: "HP", key: "hp", category: "electronics", url: "https://www.hp.com/", logo: "hp.svg", countries: ALL },
  { name: "eBay", key: "ebay", category: "electronics", url: "https://www.ebay.com/", logo: "ebay.svg", countries: ["US", "UK", "CA", "AU", "SG", "DE"] },
  { name: "AliExpress", key: "aliexpress", category: "electronics", url: "https://www.aliexpress.com/", logo: "aliexpress.svg", countries: ALL },
  { name: "Booking.com", key: "booking", category: "travel", url: "https://www.booking.com/", logo: "booking.svg", countries: ALL },
  { name: "Airbnb", key: "airbnb", category: "travel", url: "https://www.airbnb.com/", logo: "airbnb.svg", countries: ALL },
  { name: "Uber", key: "uber", category: "travel", url: "https://www.uber.com/", logo: "uber.svg", countries: ALL },
]

export interface ExistingStore {
  slug: string
  countries?: string[] | null
}

/** Store records to create, one per brand, limited to the regions that do not list it yet. */
export function planRegionalStores(existing: ExistingStore[]) {
  return BRANDS.flatMap((brand) => {
    const slug = `${brand.key}-global`
    if (existing.some((store) => store.slug === slug)) return []

    const listedIn = new Set(
      existing
        .filter((store) => store.slug === brand.key || store.slug.startsWith(`${brand.key}-`))
        .flatMap((store) => (store.countries?.length ? store.countries : getStoreCountries(store.slug)))
    )
    const countries = brand.countries.filter((code) => !listedIn.has(code))
    if (countries.length === 0) return []

    return [
      {
        name: brand.name,
        slug,
        category: brand.category,
        description: `Coupons and deals for ${brand.name}.`,
        initial: brand.name.charAt(0),
        customLogoUrl: `/logos/${brand.logo}`,
        affiliateUrl: brand.url,
        countries,
        couponsCount: 0,
        hasCoupons: false,
        hasCashback: false,
        isVerified: false,
        isActive: true,
      },
    ]
  })
}
