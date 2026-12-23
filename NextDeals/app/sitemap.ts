import type { MetadataRoute } from "next"
import { COUNTRIES } from "@/lib/countries-data"
import { FALLBACK_REGION } from "@/lib/regions"
import { getDbStores } from "@/lib/db-stores"
import { getCashbackVisibility } from "@/lib/cms-settings"
import { GUIDES, GUIDES_MODIFIED } from "@/lib/guides"
import { SITE_ORIGIN } from "@/lib/site-url"

export const revalidate = 3600

/** Public storefront pages that exist in every region. */
const STATIC_PATHS = ["", "/stores", "/coupons", "/deals", "/categories", "/guides", "/about", "/faqs", "/contact", "/help"]

/** hreflang code for a region: the copy is English everywhere (UK uses ISO "GB"). */
function hreflang(code: string) {
  return `en-${code === "UK" ? "GB" : code}`
}

async function getStoreSlugs(): Promise<string[]> {
  try {
    const stores = await getDbStores()
    return stores.map((s) => s.slug)
  } catch (error) {
    // A CMS outage must not break the sitemap: fall back to the static pages.
    console.error("sitemap: could not load stores", error)
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const storeSlugs = await getStoreSlugs()
  // /cashback returns 404 while the CMS cashback switch is off, so list it only when it is on.
  const cashbackPaths = (await getCashbackVisibility()) ? ["/cashback"] : []
  const paths = [
    ...STATIC_PATHS,
    ...cashbackPaths,
    ...GUIDES.map((guide) => `/guides/${guide.slug}`),
    ...storeSlugs.map((slug) => `/store/${slug}`),
  ]
  const regions = COUNTRIES.map((c) => ({ slug: c.code.toLowerCase(), code: c.code }))
  const url = (region: string, path: string) => `${SITE_ORIGIN}/${region}${path}`

  return paths.flatMap((path) => {
    const languages: Record<string, string> = Object.fromEntries(
      regions.filter((r) => r.code !== "GLOBAL").map((r) => [hreflang(r.code), url(r.slug, path)]),
    )
    languages["x-default"] = url(FALLBACK_REGION, path)
    return regions.map((r) => ({
      url: url(r.slug, path),
      // Only guides have a real modified date; other pages change with CMS content, so none is claimed.
      ...(path.startsWith("/guides/") ? { lastModified: GUIDES_MODIFIED } : {}),
      changeFrequency: path === "" || path === "/deals" || path === "/coupons" ? ("daily" as const) : ("weekly" as const),
      priority: path === "" ? 1 : path.startsWith("/store/") || path.startsWith("/guides/") ? 0.7 : 0.8,
      alternates: { languages },
    }))
  })
}
