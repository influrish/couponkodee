/**
 * Homepage banner slides per region.
 *
 * Adding a country in lib/countries-data.ts is enough: without artwork it gets
 * branded text cards built from its popularStores. To give it artwork, add the
 * files to public/banners and one REGION_ARTWORK entry here. Banners added in
 * the CMS override both.
 */
import { getBrandLogo } from "./brand-logos"
import { type HeroBannerItem } from "./cms-types"
import { type CountryInfo } from "./countries-data"

export interface BannerSlide {
  id: string
  storeName: string
  storeSlug: string
  storeLogo: string | null
  /** null renders a text card instead of an image */
  bannerImage: string | null
  title: string
  subtitle: string
  linkUrl: string
}

interface Artwork {
  storeName: string
  storeSlug?: string
  /** File name in public/banners, without the extension */
  file: string
}

const MAX_GENERATED_SLIDES = 5

export const REGION_ARTWORK: Record<string, Artwork[]> = {
  IN: [
    { storeName: "Amazon India", storeSlug: "amazon", file: "banner-amazon-in" },
    { storeName: "Flipkart", file: "banner-flipkart-in" },
    { storeName: "Myntra", file: "banner-myntra-in" },
    { storeName: "Swiggy", file: "banner-swiggy-in" },
    { storeName: "Ajio", file: "banner-ajio-in" },
  ],
  US: [
    { storeName: "Amazon US", storeSlug: "amazon", file: "banner-amazon-us" },
    { storeName: "Walmart", file: "banner-walmart-us" },
    { storeName: "Target", file: "banner-target-us" },
    { storeName: "Best Buy", file: "banner-bestbuy-us" },
    { storeName: "Nike", file: "banner-nike-us" },
  ],
  UK: [
    { storeName: "Amazon UK", storeSlug: "amazon", file: "banner-amazon-uk" },
    { storeName: "ASOS", file: "banner-asos-uk" },
    { storeName: "Currys", file: "banner-currys-uk" },
    { storeName: "Boots", file: "banner-boots-uk" },
    { storeName: "Argos", file: "banner-argos-uk" },
  ],
  CA: [
    { storeName: "Amazon Canada", file: "banner-amazon-ca" },
    { storeName: "Walmart CA", file: "banner-walmart-ca" },
    { storeName: "Best Buy CA", file: "banner-bestbuy-ca" },
    { storeName: "Canadian Tire", file: "banner-canadiantire-ca" },
    { storeName: "Lululemon", file: "banner-lululemon-ca" },
    { storeName: "Costco CA", file: "banner-costco-ca" },
  ],
  AU: [
    { storeName: "Woolworths", file: "banner-woolworths-au" },
    { storeName: "JB Hi-Fi", file: "banner-jbhifi-au" },
    { storeName: "The Iconic", file: "banner-theiconic-au" },
  ],
  AE: [
    { storeName: "Noon", file: "banner-noon-ae" },
    { storeName: "Sharaf DG", file: "banner-sharafdg-ae" },
  ],
  SG: [
    { storeName: "Lazada SG", file: "banner-lazada-sg" },
    { storeName: "Grab", file: "banner-grab-sg" },
  ],
  DE: [
    { storeName: "MediaMarkt", file: "banner-mediamarkt-de" },
    { storeName: "Otto", file: "banner-otto-de" },
  ],
}

const toSlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

// A region with fewer artworks than this is topped up with text cards,
// so the three-card desktop layout is always full
const MIN_SLIDES = 3

function buildSlide(
  country: CountryInfo,
  storeName: string,
  storeSlug: string,
  bannerImage: string | null
): BannerSlide {
  return {
    id: `${country.code}-${storeSlug}`,
    storeName,
    storeSlug,
    storeLogo: getBrandLogo(storeSlug) || getBrandLogo(storeName),
    bannerImage,
    title: `${storeName} coupons and deals`,
    subtitle:
      country.code === "GLOBAL"
        ? "Verified codes and offers for online shoppers."
        : `Verified codes and offers for shoppers in ${country.name}.`,
    linkUrl: `/store/${storeSlug}`,
  }
}

function regionSlides(country: CountryInfo): BannerSlide[] {
  const slides = (REGION_ARTWORK[country.code] ?? []).map(({ storeName, storeSlug, file }) =>
    buildSlide(country, storeName, storeSlug ?? toSlug(storeName), `/banners/${file}.svg`)
  )
  const target = slides.length ? MIN_SLIDES : MAX_GENERATED_SLIDES

  for (const storeName of country.popularStores) {
    if (slides.length >= target) break
    const slug = toSlug(storeName)
    if (slides.some((slide) => slide.storeSlug === slug)) continue
    slides.push(buildSlide(country, storeName, slug, null))
  }

  return slides
}

function cmsSlides(country: CountryInfo, banners: HeroBannerItem[]): BannerSlide[] {
  const matching = banners.filter((banner) => {
    const code = banner.countryCode?.trim().toUpperCase()
    return Boolean(banner.storeName?.trim()) && (!code || code === "ALL" || code === country.code)
  })
  const artwork = regionSlides(country)

  return matching.map((banner, index) => {
    const slug = toSlug(banner.storeName)
    const fallback = artwork.find((slide) => slide.storeSlug === slug)?.bannerImage ?? null
    const slide = buildSlide(country, banner.storeName, slug, banner.bannerImage || fallback)

    return {
      ...slide,
      id: `${country.code}-cms-${index}`,
      title: banner.title || slide.title,
      subtitle: banner.subtitle || slide.subtitle,
      linkUrl: banner.linkUrl || `/stores?q=${encodeURIComponent(banner.storeName)}`,
    }
  })
}

export function getHeroSlides(country: CountryInfo, customBanners: HeroBannerItem[] = []): BannerSlide[] {
  const custom = cmsSlides(country, customBanners)
  return custom.length ? custom : regionSlides(country)
}
