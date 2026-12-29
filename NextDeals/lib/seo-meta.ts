import type { Metadata } from "next"
import { headers } from "next/headers"
import { COUNTRIES } from "@/lib/countries-data"
import { getCashbackVisibility } from "@/lib/cms-settings"
import { DEFAULT_REGION } from "@/lib/regions"
import { SITE_ORIGIN } from "@/lib/site-url"
import {
  PAGE_COPY,
  REGION_WORDING,
  SHARE_BRANDS,
  SHARE_COPY,
  type MetaContext,
  type PageKey,
} from "@/lib/text"

const PAGE_PATHS: Record<PageKey, string> = {
  home: "",
  stores: "/stores",
  coupons: "/coupons",
  deals: "/deals",
  cashback: "/cashback",
  categories: "/categories",
  faqs: "/faqs",
  help: "/help",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  affiliateDisclosure: "/affiliate-disclosure",
}

/** Default 1200x630 share image used on every page until a page sets its own. */
const SOCIAL_IMAGE = {
  url: `${SITE_ORIGIN}/og-share.png`,
  width: 1200,
  height: 630,
  alt: "CouponKodee: verified coupon codes and deals",
}

/** Open Graph and Twitter tags shared by every page, so no page ships without a large preview image. */
function buildSocialPreview(title: string | undefined, description: string | undefined, url: string): Metadata {
  return {
    openGraph: { type: "website", siteName: "CouponKodee", title, description, url, images: [SOCIAL_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SOCIAL_IMAGE.url] },
  }
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("")
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
}

/** Builds the wording context for a region slug ("in", "us", ...). Unknown regions use the global wording. */
export function buildMetaContext(region: string, cashback: boolean): MetaContext {
  const country = COUNTRIES.find((c) => c.code.toLowerCase() === region.toLowerCase())
  const code = country?.code ?? "GLOBAL"
  const isGlobal = code === "GLOBAL"
  const wording = REGION_WORDING[code] ?? REGION_WORDING.GLOBAL
  return {
    where: wording.in,
    adjective: wording.adjective,
    stores: isGlobal ? "" : joinNames((country?.popularStores ?? []).slice(0, 3)),
    isGlobal,
    cashback,
    countryCode: code,
    countryName: isGlobal ? "all supported regions" : (country?.name ?? ""),
    currency: isGlobal || !country ? "" : `${country.currencyCode} (${country.currency})`,
  }
}

/** Wording context for the current request's region, used by page copy. */
export async function getRequestMetaContext(cashback: boolean): Promise<MetaContext> {
  const region = (await headers()).get("x-region") || DEFAULT_REGION
  return buildMetaContext(region, cashback)
}

/** Home page links are what people share, so they get their own short, brand-led preview. */
function buildShareText({ countryCode, isGlobal, where }: MetaContext) {
  const country = COUNTRIES.find((c) => c.code === countryCode)
  const brands = SHARE_BRANDS[countryCode] ?? (country?.popularStores ?? []).slice(0, 3)
  return {
    title: SHARE_COPY.title(isGlobal ? "Worldwide" : where),
    description: SHARE_COPY.description(brands),
  }
}

/** Title, description and social preview for a page in one region. Canonical and hreflang come from the layout. */
export function buildPageMetadata(page: PageKey, region: string, cashback: boolean): Metadata {
  const copy = PAGE_COPY[page]
  const context = buildMetaContext(region, cashback)
  const title = copy.title(context)
  const description = copy.description(context)
  const share = page === "home" ? buildShareText(context) : { title, description }
  return {
    title,
    description,
    ...buildSocialPreview(share.title, share.description, `${SITE_ORIGIN}/${region}${PAGE_PATHS[page]}`),
  }
}

/** Metadata for the current request's region. Use as `export const generateMetadata = () => getPageMetadata("coupons")`. */
export async function getPageMetadata(page: PageKey): Promise<Metadata> {
  const region = (await headers()).get("x-region") || DEFAULT_REGION
  const cashback = await getCashbackVisibility()
  return buildPageMetadata(page, region, cashback)
}

export const MAX_TITLE_LENGTH = 60

/** First candidate that fits in a search result title; falls back to a truncated last candidate. */
export function fitTitle(candidates: string[], max = MAX_TITLE_LENGTH): string {
  const fitting = candidates.find((c) => c.length <= max)
  if (fitting) return fitting
  const last = candidates[candidates.length - 1]
  return `${last.slice(0, max - 1).trimEnd()}…`
}

/** Adds Open Graph and Twitter previews to metadata a page built itself (store, category, CMS pages). */
export async function withSocialPreview(metadata: Metadata, path: string): Promise<Metadata> {
  const region = (await headers()).get("x-region") || DEFAULT_REGION
  const title = typeof metadata.title === "string" ? metadata.title : undefined
  const description = metadata.description ?? undefined
  return {
    ...metadata,
    ...buildSocialPreview(title, description, `${SITE_ORIGIN}/${region}${path}`),
  }
}

/** "in India", "in the US", "worldwide" for the current request's region. */
export async function getRegionPhrase(): Promise<string> {
  const region = (await headers()).get("x-region") || DEFAULT_REGION
  return buildMetaContext(region, false).where
}
