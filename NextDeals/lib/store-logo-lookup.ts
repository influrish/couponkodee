import { getBrandLogo } from "@/lib/brand-logos"

export interface StoreLogoEntry {
  name: string
  slug: string
  logoUrl?: string
  countries?: string[]
}

const toKey = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "")

/**
 * Finds the logo set for a merchant's store, preferring the store that serves the
 * visitor's country. Falls back to the bundled artwork for unknown merchants.
 */
export function findStoreLogo(stores: StoreLogoEntry[], merchant: string, countryCode: string): string | null {
  const key = toKey(merchant)
  const matches = stores.filter((store) => store.logoUrl && (toKey(store.slug) === key || toKey(store.name) === key))
  const local = matches.find((store) => store.countries?.includes(countryCode))

  return (local ?? matches[0])?.logoUrl ?? getBrandLogo(merchant)
}
