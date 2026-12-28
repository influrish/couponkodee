/**
 * Offer helpers with no data attached, safe to import in the browser. Keeping
 * them apart from stores-data stops the built-in sample codes being downloaded.
 */
import { getStoreCountries } from "@/lib/countries-data"
import type { StoreItem, StoreOffer } from "@/lib/stores-data"

export function getStoreOffers(store: StoreItem): StoreOffer[] {
  const storeCountries = store.countries || getStoreCountries(store.slug)
  if (store.offers && store.offers.length > 0) {
    const offers = store.offers.map((o) => ({
      ...o,
      countries: o.countries || storeCountries,
    }))

    // If store has cashbackRate but no cashback offer listed, append verified cashback offer
    if (store.cashbackRate && !offers.some((o) => o.type === "cashback")) {
      offers.push({
        id: `${store.id}-cb`,
        title: `Earn ${store.cashbackRate} on All Valid Orders`,
        description: store.cashbackTerms || `Activate cashback before shopping at ${store.name} to receive real bank rewards.`,
        discount: store.cashbackRate,
        type: "cashback",
        affiliateUrl: store.affiliateUrl,
        isVerified: true,
        countries: storeCountries,
      })
    }

    return offers
  }

  // If store has cashbackRate but no coupon/deal offers, return verified cashback offer
  if (store.cashbackRate) {
    return [
      {
        id: `${store.id}-cb`,
        title: `Earn ${store.cashbackRate} on All Valid Orders`,
        description: store.cashbackTerms || `Activate cashback before shopping at ${store.name} to receive real bank rewards.`,
        discount: store.cashbackRate,
        type: "cashback",
        affiliateUrl: store.affiliateUrl,
        isVerified: true,
        countries: storeCountries,
      },
    ]
  }

  // If the store has 0 valid offers, return empty array without synthesizing fake offers
  return []
}

export function filterOffersByCashback(offers: StoreOffer[], isCashbackEnabled: boolean): StoreOffer[] {
  if (isCashbackEnabled) return offers
  return offers.filter(
    (o) => o.type !== "cashback" && !/cashback/i.test(o.title || "") && !/cashback/i.test(o.discount || "")
  )
}
