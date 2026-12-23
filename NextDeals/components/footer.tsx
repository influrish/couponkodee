import Link from "@/components/localized-link"
import NextLink from "next/link"
import { BrandLogo } from "@/components/brand-logo"
import { FooterLinkGroup } from "@/components/site-footer/footer-link-group"
import { SocialLinks } from "@/components/site-footer/social-links"
import { FOOTER_FOCUS_RING, FOOTER_LINK } from "@/components/site-footer/styles"
import { defaultFooterData, type FooterData } from "@/lib/cms-types"
import { COUNTRIES } from "@/lib/countries-data"
import { filterFooterColumns, withoutCashbackCopy } from "@/lib/footer-utils"

interface FooterProps {
  initialData?: FooterData
  isCashbackEnabled?: boolean
}

export function Footer({ initialData, isCashbackEnabled = false }: FooterProps) {
  const data = initialData ?? defaultFooterData
  const brand = data.brand ?? defaultFooterData.brand
  const copyright = data.copyright ?? defaultFooterData.copyright
  const appearance = data.appearance ?? defaultFooterData.appearance ?? {}
  const socialLinks = data.socialLinks ?? defaultFooterData.socialLinks

  const columns = filterFooterColumns(
    data.columns?.length ? data.columns : defaultFooterData.columns,
    isCashbackEnabled,
  )
  const tagline = withoutCashbackCopy(brand.tagline || "The Smart Savings Hub", isCashbackEnabled)
  const bio = withoutCashbackCopy(brand.bio, isCashbackEnabled)
  const copyrightText = (copyright.text || defaultFooterData.copyright.text).replace(
    /\{year\}/g,
    String(new Date().getFullYear()),
  )

  return (
    // The dashed top edge echoes the coupon ticket buttons used across the site.
    <footer className="site-footer !mt-20 border-t-2 border-dashed border-slate-300 bg-slate-50 text-slate-600">
      <div className="container py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo
              brandName={brand.brandName}
              brandHighlight={brand.brandHighlight}
              customLogoUrl={brand.customLogoUrl}
              size="lg"
              tone="dark"
            />
            <p className="mt-3 text-sm font-medium text-slate-900">{tagline}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed">{bio}</p>
            {appearance.showSocialLinks !== false && (
              <div className="mt-6">
                <SocialLinks links={socialLinks} brandName={`${brand.brandName}${brand.brandHighlight}`} />
              </div>
            )}
          </div>

          {/* Link columns: accordion on phones, open columns from sm */}
          <nav aria-label="Footer" className="sm:grid sm:grid-cols-3 sm:gap-x-6 lg:col-span-8">
            {columns.map((column) => (
              <FooterLinkGroup key={column.title} column={column} />
            ))}
          </nav>
        </div>

        {/* Country pages: plain links so every regional site is reachable without JavaScript */}
        <nav aria-label="Coupons by country" className="mt-10 hidden border-t border-slate-200 pt-6 sm:block">
          <h3 className="text-sm font-medium text-slate-900">Coupons by country</h3>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            {COUNTRIES.map((country) => (
              <li key={country.code}>
                <NextLink
                  href={`/${country.code.toLowerCase()}`}
                  className={`inline-block rounded py-1 text-sm ${FOOTER_LINK} ${FOOTER_FOCUS_RING}`}
                >
                  {country.code === "GLOBAL" ? "Worldwide" : country.name}
                </NextLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Legal line */}
      {appearance.showCopyrightBar !== false && (
        <div className="border-t border-slate-200">
          <div className="container flex flex-col items-center justify-between gap-2 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 text-xs text-slate-500 sm:flex-row">
            <p className="text-center sm:text-left">{copyrightText}</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-5">
              {copyright.bottomLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.url} className={`inline-block rounded py-1 ${FOOTER_LINK} ${FOOTER_FOCUS_RING}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </footer>
  )
}
