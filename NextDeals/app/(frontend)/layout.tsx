import { BRAND_ASSETS } from "@/lib/brand-assets"
import type React from "react"
import type { Metadata, Viewport } from "next"
// Self-hosted variable font: no runtime request to Google, works offline, and
// unicode-range subsets (incl. latin-ext for ₹) load only when a page needs them.
import "@fontsource-variable/plus-jakarta-sans/wght.css"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthProvider } from "@/components/auth-context"
import { CountryProvider } from "@/components/country-context"
import { CashbackProvider } from "@/components/cashback-context"
import { StoreLogoProvider } from "@/components/store-logo-context"
import { getDbStores } from "@/lib/db-stores"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getHeaderData, getFooterData, getCashbackVisibility, getAccountsVisibility } from "@/lib/cms-settings"
import { headers } from "next/headers"
import Script from "next/script"
import { COUNTRIES } from "@/lib/countries-data"
import { SITE_ORIGIN } from "@/lib/site-url"
import { buildPageMetadata } from "@/lib/seo-meta"
import { DEFAULT_REGION, FALLBACK_REGION, regionToCountryCode } from "@/lib/regions"

export const dynamic = "force-dynamic"

// Public GA4 measurement ID (not a secret). Override per environment with NEXT_PUBLIC_GA_ID.
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-RP1F7CF3RN"

export const viewport: Viewport = {
  themeColor: "#7c3aed",
  colorScheme: "light",
}

/** Region and region-less path for this request, set by middleware.ts. */
async function getRequestRegion() {
  const h = await headers()
  return { region: h.get("x-region") || DEFAULT_REGION, path: h.get("x-pathname") || "/" }
}

/** Content language tag for a country: the copy is English everywhere (UK uses ISO "GB"). */
function contentLanguage(countryCode: string) {
  if (countryCode === "GLOBAL") return "en"
  return `en-${countryCode === "UK" ? "GB" : countryCode}`
}

function regionUrl(region: string, path: string) {
  return `/${region}${path === "/" ? "" : path}`
}

export async function generateMetadata(): Promise<Metadata> {
  const { region, path } = await getRequestRegion()

  // One URL per region; hreflang tells search engines which to show in each country.
  const languages: Record<string, string> = Object.fromEntries(
    COUNTRIES.filter((c) => c.code !== "GLOBAL").map((c) => [contentLanguage(c.code), regionUrl(c.code.toLowerCase(), path)])
  )
  languages["x-default"] = regionUrl(FALLBACK_REGION, path)

  return {
    metadataBase: new URL(SITE_ORIGIN),
    ...buildPageMetadata("home", region, true),
    alternates: { canonical: regionUrl(region, path), languages },
    icons: {
      icon: [
        { url: BRAND_ASSETS.favicon, sizes: "48x48" },
        { url: BRAND_ASSETS.icon, type: "image/png", sizes: "192x192" },
      ],
      apple: BRAND_ASSETS.appleIcon,
    },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [headerData, footerData, isCashbackEnabled, areAccountsEnabled, stores] = await Promise.all([
    getHeaderData(),
    getFooterData(),
    getCashbackVisibility(),
    getAccountsVisibility(),
    getDbStores(),
  ])
  // Only what the logo lookup needs, to keep the page payload small
  const storeLogos = stores.map(({ name, slug, logoUrl, countries }) => ({ name, slug, logoUrl, countries }))
  const { region } = await getRequestRegion()
  const countryCode = regionToCountryCode(region)
  const locale = contentLanguage(countryCode)

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Google Analytics 4 */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        {/* The storefront is designed light-only; following the OS theme rendered dark text on dark cards. */}
        <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false} disableTransitionOnChange>
          <CashbackProvider enabled={isCashbackEnabled}>
            <CountryProvider initialCode={countryCode}>
              <StoreLogoProvider stores={storeLogos}>
              <AuthProvider>
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-purple-800 focus:shadow-lg"
                >
                  Skip to main content
                </a>
                <div className="min-h-screen flex flex-col overflow-x-clip w-full">
                  <Header
                    initialData={headerData}
                    isCashbackEnabled={isCashbackEnabled}
                    areAccountsEnabled={areAccountsEnabled}
                  />
                  <main id="main-content" tabIndex={-1} className="flex-1 w-full overflow-x-clip outline-none">{children}</main>
                  <Footer initialData={footerData} isCashbackEnabled={isCashbackEnabled} />
                </div>
              </AuthProvider>
              </StoreLogoProvider>
            </CountryProvider>
          </CashbackProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}