import Link from "@/components/localized-link"
import NextLink from "next/link"
import { BadgeCheck, ShieldCheck, Store, Tag, type LucideIcon } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { FooterLinkGroup } from "@/components/site-footer/footer-link-group"
import { SocialLinks } from "@/components/site-footer/social-links"
import { defaultFooterData, type FooterData } from "@/lib/cms-types"
import { COUNTRIES } from "@/lib/countries-data"
import { filterFooterColumns, withoutCashbackCopy } from "@/lib/footer-utils"

interface FooterProps {
  initialData?: FooterData
  isCashbackEnabled?: boolean
}

interface TrustPoint {
  icon: LucideIcon
  title: string
  detail: string
}

const TRUST_POINTS: TrustPoint[] = [
  { icon: BadgeCheck, title: "Verified offers", detail: "Codes checked before they go live" },
  { icon: Tag, title: "Free to use", detail: "No fees, no sign-up to see a code" },
  { icon: Store, title: "500+ stores", detail: "Top brands across every category" },
  { icon: ShieldCheck, title: "Fully transparent", detail: "We always disclose how we earn" },
]

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"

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
    <footer className="site-footer relative !mt-20 border-0 bg-slate-950 text-slate-300">
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

      {/* Trust strip */}
      <div className="border-b border-white/10">
        <ul className="container grid grid-cols-2 gap-x-4 gap-y-4 py-6 lg:grid-cols-4 lg:gap-x-8 lg:py-8">
          {TRUST_POINTS.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex items-center gap-3 sm:items-start">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300 sm:h-10 sm:w-10 sm:rounded-xl">
                <Icon aria-hidden="true" className="h-[18px] w-[18px] !bg-transparent sm:h-5 sm:w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-tight text-white">{title}</span>
                <span className="mt-0.5 hidden text-sm text-slate-400 sm:block">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="container py-8 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo
              brandName={brand.brandName}
              brandHighlight={brand.brandHighlight}
              customLogoUrl={brand.customLogoUrl}
              size="lg"
              tone="light"
            />
            <p className="mt-3 text-sm font-semibold text-violet-300">{tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">{bio}</p>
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
        <nav aria-label="Coupons by country" className="mt-8 hidden border-t border-white/10 pt-6 sm:block">
          <h3 className="text-sm font-semibold text-white">Coupons by country</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-2 lg:flex lg:flex-wrap lg:gap-x-5 lg:gap-y-0">
            {COUNTRIES.map((country) => (
              <li key={country.code} className="odd:last:col-span-2 sm:odd:last:col-span-1">
                <NextLink
                  href={`/${country.code.toLowerCase()}`}
                  className={`flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs leading-snug sm:text-sm text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white lg:min-h-0 lg:rounded lg:border-0 lg:bg-transparent lg:px-0 lg:py-1.5 ${FOCUS_RING}`}
                >
                  {country.code === "GLOBAL" ? "Worldwide" : country.name}
                </NextLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Legal bar */}
      {appearance.showCopyrightBar !== false && (
        <div className="border-t border-white/10">
          <div className="container flex flex-col items-center justify-between gap-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 text-xs text-slate-400 sm:text-sm lg:flex-row">
            <p className="text-center sm:text-left">{copyrightText}</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-5">
              {copyright.bottomLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.url} className={`inline-block rounded py-1 transition-colors hover:text-white ${FOCUS_RING}`}>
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
