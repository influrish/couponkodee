const PRODUCTION_ORIGIN = "https://couponkodee.com"

const LOCAL_ORIGIN_PATTERN = /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?(\/|$)/i

/**
 * Public origin of the storefront, without a trailing slash. Configure with NEXT_PUBLIC_SITE_URL.
 * A localhost value is only honoured outside production builds: it is inlined at build time, so a
 * build made with a local .env file would otherwise publish localhost in every canonical URL,
 * hreflang link, sitemap entry and structured-data URL.
 */
export function resolveSiteOrigin(configured: string | undefined, nodeEnv: string | undefined): string {
  const value = configured?.trim()
  const isLocalValue = value ? LOCAL_ORIGIN_PATTERN.test(value) : false
  const useConfigured = Boolean(value) && !(nodeEnv === "production" && isLocalValue)
  return (useConfigured ? (value as string) : PRODUCTION_ORIGIN).replace(/\/+$/, "")
}

export const SITE_ORIGIN = resolveSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL, process.env.NODE_ENV)
