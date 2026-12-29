import { NextResponse, type NextRequest } from "next/server"
import {
  DEFAULT_REGION,
  FALLBACK_REGION,
  REGION_COOKIE,
  countryCodeToRegion,
  isLinkPreviewAgent,
  isRegionSlug,
  regionFromIsoCountry,
  regionToCountryCode,
  splitRegion,
} from "@/lib/regions"
import { isStorefrontPath, resolveSplitRoute } from "@/lib/split-hosting"

const ONE_YEAR = 60 * 60 * 24 * 365

/**
 * /in/stores  -> serves /stores with region "in" (URL stays /in/stores)
 * /stores     -> 307 to /<preferred region>/stores
 * Preferred region: saved cookie, then the visitor's country (Cloudflare), then India.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl

  const route = resolveSplitRoute(pathname, search)
  if (route.action === "redirect") return NextResponse.redirect(route.url, 307)
  if (route.action === "proxy") return NextResponse.rewrite(route.url)
  if (!isStorefrontPath(pathname)) return NextResponse.next()

  const { region, path } = splitRegion(pathname)

  if (region) {
    const url = req.nextUrl.clone()
    url.pathname = path

    const headers = new Headers(req.headers)
    headers.set("x-region", region)
    headers.set("x-pathname", path)

    const res = NextResponse.rewrite(url, { request: { headers } })
    const countryCode = regionToCountryCode(region)
    if (req.cookies.get(REGION_COOKIE)?.value !== countryCode) {
      res.cookies.set(REGION_COOKIE, countryCode, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" })
    }
    return res
  }

  // A shared link to the bare domain shows the worldwide card, whatever the sender's country
  if (pathname === "/" && isLinkPreviewAgent(req.headers.get("user-agent"))) {
    const headers = new Headers(req.headers)
    headers.set("x-region", FALLBACK_REGION)
    headers.set("x-pathname", "/")
    return NextResponse.rewrite(req.nextUrl.clone(), { request: { headers } })
  }

  const saved = req.cookies.get(REGION_COOKIE)?.value
  const preferred =
    (saved && isRegionSlug(saved) ? countryCodeToRegion(saved) : null) ??
    regionFromIsoCountry(req.headers.get("cf-ipcountry")) ??
    DEFAULT_REGION

  const url = req.nextUrl.clone()
  url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`
  url.search = search
  return NextResponse.redirect(url, 307)
}

export const config = {
  // Storefront pages, plus the CMS paths that split hosting redirects or proxies
  matcher: ["/((?!api|admin|out|reveal|media|_next|.*\\..*).*)", "/admin", "/admin/:path*", "/api/:path*", "/media/:path*"],
}
