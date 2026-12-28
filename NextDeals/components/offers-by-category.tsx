"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import { copyCode } from "@/lib/sealed-code"
import { CalendarDays, ChevronDown, ChevronRight } from "lucide-react"
import Link from "@/components/localized-link"
import { useCountry } from "@/components/country-context"
import { useCashbackVisibility } from "@/components/cashback-context"
import { GetDealButton } from "@/components/get-deal-button"
import { SectionHeader } from "@/components/section-header"
import { CouponModal } from "@/components/coupon-modal"
import { CouponRevealButton } from "@/components/coupon-reveal-button"
import { isEntityInCountry } from "@/lib/countries-data"
import {
  buildCategoryTabs,
  formatOfferBadge,
  formatValidTill,
  type CategoryOffer,
} from "@/lib/offers-by-category"
import { getStoreOffers } from "@/lib/store-offers"
import type { StoreItem } from "@/lib/stores-data"

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
const COPIED_RESET_MS = 3500

interface OffersByCategoryProps {
  stores: StoreItem[]
  title: string
  cardsPerTab: number
  hiddenCategories: string[]
}

function buildRedirectUrl(offer: CategoryOffer): string {
  const params = new URLSearchParams({ url: offer.affiliateUrl || "#", merchant: offer.merchant.toLowerCase() })
  if (offer.code) params.set("code", offer.code)
  return `/out?${params.toString()}`
}

function CategoryOfferCard({ offer }: { offer: CategoryOffer }) {
  const { country } = useCountry()
  const [copied, setCopied] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const detailsId = useId()

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current)
  }, [])

  const badge = formatOfferBadge(offer.discount)
  const validTill = formatValidTill(offer.expiresAt, country.code)
  const redirectUrl = buildRedirectUrl(offer)

  const revealCode = () => {
    if (!offer.code) return
    copyCode(offer.code)
    setCopied(true)
    if (resetTimer.current) clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS)
    openOffer()
  }

  // Opens the store (which sets the affiliate cookie) and shows the offer popup
  const openOffer = () => {
    window.open(redirectUrl, "_blank", "noopener,noreferrer")
    setIsModalOpen(true)
  }

  const handleCardClick = () => {
    if (isModalOpen) return
    if (offer.code) revealCode()
    else openOffer()
  }

  return (
    <li onClick={handleCardClick} className="flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="relative flex flex-1 flex-col items-center px-4 pb-4 pt-5 text-center">
        {badge && (
          <span className="absolute left-0 top-3 rounded-r bg-rose-600 px-2 py-0.5 text-[11px] font-bold leading-4 text-white">
            {badge}
          </span>
        )}

        <button
          type="button"
          aria-label={`Open ${offer.merchant} offer`}
          className={`flex h-[4.5rem] w-32 items-center justify-center rounded-xl border border-slate-100 bg-white p-2 shadow-sm ${FOCUS_RING}`}
        >
          {offer.logoUrl && !logoFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={offer.logoUrl}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setLogoFailed(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="line-clamp-2 text-sm font-semibold text-slate-800">{offer.merchant}</span>
          )}
        </button>

        <p className="mt-3 line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-slate-800">{offer.title}</p>

        <div className="mt-3 w-full" onClick={(event) => event.stopPropagation()}>
          {offer.code ? (
            <CouponRevealButton code={offer.code} merchant={offer.merchant} revealed={copied} onReveal={revealCode} />
          ) : (
            <GetDealButton href={redirectUrl} merchant={offer.merchant} onClick={() => setIsModalOpen(true)} />
          )}
        </div>
      </div>

      <div className="cursor-auto border-t border-slate-100 px-4 py-2.5" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 text-xs">
          <button
            type="button"
            aria-expanded={detailsOpen}
            aria-controls={detailsId}
            onClick={() => setDetailsOpen((open) => !open)}
            className={`inline-flex items-center gap-1 rounded font-semibold text-violet-700 hover:text-violet-900 ${FOCUS_RING}`}
          >
            Show Details
            <ChevronDown
              aria-hidden="true"
              className={`h-3.5 w-3.5 transition-transform !bg-transparent ${detailsOpen ? "rotate-180" : ""}`}
            />
          </button>
          {validTill && (
            <span className="inline-flex items-center gap-1 text-slate-600">
              <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 !bg-transparent" />
              Valid till {validTill}
            </span>
          )}
        </div>
        <div id={detailsId} hidden={!detailsOpen} className="mt-2 text-xs leading-relaxed text-slate-700">
          {offer.description || "Terms of the store apply. Offer is subject to availability."}
        </div>
      </div>

      {isModalOpen && (
        <CouponModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          coupon={{
            title: offer.title,
            code: offer.code || "",
            merchant: offer.merchant,
            discount: offer.discount,
            description: offer.description,
            affiliateUrl: offer.affiliateUrl,
            isVerified: true,
          }}
        />
      )}
    </li>
  )
}

/**
 * Homepage "Offers By Category": a tab per store category with that category's live
 * offers. Tabs, offers and expiry dates all come from Stores, Coupon Offers and Deals
 * in the admin, and the section's title, size and hidden categories from Site Settings.
 */
export function OffersByCategory({ stores, title, cardsPerTab, hiddenCategories }: OffersByCategoryProps) {
  const { country } = useCountry()
  const isCashbackEnabled = useCashbackVisibility()
  const tabsId = useId()
  const [activeSlug, setActiveSlug] = useState<string>("")

  const tabs = useMemo(() => {
    const regional = stores.filter((store) => isEntityInCountry(store.countries, store.slug, country.code))
    return buildCategoryTabs(regional, getStoreOffers, {
      perTab: cardsPerTab,
      hiddenCategories,
      includeCashback: isCashbackEnabled,
    })
  }, [stores, country.code, cardsPerTab, hiddenCategories, isCashbackEnabled])

  if (tabs.length === 0) return null

  const active = tabs.find((tab) => tab.slug === activeSlug) ?? tabs[0]

  const moveFocus = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = tabs[(index + step + tabs.length) % tabs.length]
    setActiveSlug(next.slug)
    document.getElementById(`${tabsId}-tab-${next.slug}`)?.focus()
  }

  return (
    <section id="offers-by-category" aria-labelledby={`${tabsId}-title`} className="section-block">
      <SectionHeader id={`${tabsId}-title`} title={title} />

      <div
        role="tablist"
        aria-label={title}
        className="no-scrollbar mt-4 flex gap-1 overflow-x-auto border-b border-slate-200"
      >
        {tabs.map((tab, index) => {
          const selected = tab.slug === active.slug
          return (
            <button
              key={tab.slug}
              id={`${tabsId}-tab-${tab.slug}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${tabsId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveSlug(tab.slug)}
              onKeyDown={(event) => moveFocus(event, index)}
              className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${FOCUS_RING} ${
                selected ? "border-violet-700 text-violet-800" : "border-transparent text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div id={`${tabsId}-panel`} role="tabpanel" aria-labelledby={`${tabsId}-tab-${active.slug}`}>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {active.offers.map((offer) => (
            <CategoryOfferCard key={offer.id} offer={offer} />
          ))}
        </ul>

        <div className="mt-6 flex justify-center">
          <Link
            href={`/category/${active.slug}`}
            className={`inline-flex items-center gap-1.5 rounded-full border border-violet-700 px-5 py-2 text-sm font-semibold text-violet-800 transition-colors hover:bg-violet-50 ${FOCUS_RING}`}
          >
            View All {active.label} Offers
            <ChevronRight aria-hidden="true" className="h-4 w-4 !bg-transparent" />
          </Link>
        </div>
      </div>
    </section>
  )
}
