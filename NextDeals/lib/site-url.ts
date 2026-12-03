/** Public origin of the storefront, without a trailing slash. Configure with NEXT_PUBLIC_SITE_URL. */
export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://couponkodee.com").replace(/\/+$/, "")
