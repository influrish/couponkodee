"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowRight, BadgeCheck, ChevronRight, Star } from "lucide-react"
import Link from "@/components/localized-link"
import { getBrandLogo } from "@/lib/brand-logos"
import { formatOfferCount, getOfferCount } from "@/lib/offer-count"
import type { StoreItem } from "@/lib/stores-data"

/** Tiles per page: 3x3 on phones, 4x3 on tablets, 5x3 on desktop. */
const PAGE_SIZE = { phone: 9, tablet: 12, desktop: 15 } as const

const FOCUS_RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"

function usePageSize() {
  const [size, setSize] = useState<number>(PAGE_SIZE.desktop)
  useEffect(() => {
    const tablet = window.matchMedia("(min-width: 640px)")
    const desktop = window.matchMedia("(min-width: 1024px)")
    const update = () => setSize(desktop.matches ? PAGE_SIZE.desktop : tablet.matches ? PAGE_SIZE.tablet : PAGE_SIZE.phone)
    update()
    tablet.addEventListener("change", update)
    desktop.addEventListener("change", update)
    return () => {
      tablet.removeEventListener("change", update)
      desktop.removeEventListener("change", update)
    }
  }, [])
  return size
}

function useStoreLogo(store: StoreItem) {
  const [failed, setFailed] = useState(false)
  const src = store.logoUrl || getBrandLogo(store.slug) || getBrandLogo(store.name)
  return { src: failed ? null : src, onError: () => setFailed(true) }
}

/** Logo (or the store name when there is no logo) centred in a fixed-height area. */
function StoreLogo({ store, className }: { store: StoreItem; className: string }) {
  const { src, onError } = useStoreLogo(store)
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" loading="lazy" decoding="async" onError={onError} className={`object-contain ${className}`} />
  ) : (
    <span className="line-clamp-2 text-center text-sm font-semibold leading-tight text-slate-800">{store.name}</span>
  )
}

/** Compact logo tile: logo on top, live offer count underneath from the sm breakpoint up. */
function StoreTileCard({ store, className = "" }: { store: StoreItem; className?: string }) {
  const offers = formatOfferCount(getOfferCount(store))
  return (
    <Link
      href={`/store/${store.slug}`}
      aria-label={`${store.name}, ${offers}`}
      className={`group flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md motion-reduce:hover:translate-y-0 ${FOCUS_RING} ${className}`}
    >
      <span className="flex h-[4.5rem] items-center justify-center p-2.5 sm:h-24 sm:p-3">
        <StoreLogo store={store} className="h-full w-full" />
      </span>
      <span className="hidden border-t border-slate-100 bg-slate-50/60 py-1.5 text-center text-xs font-medium text-slate-600 sm:block">
        {offers}
      </span>
    </Link>
  )
}

/** The store with the most live offers, shown as a larger card beside (or above) the grid. */
function FeaturedStore({ store }: { store: StoreItem }) {
  const offers = getOfferCount(store)
  // Real offers only; the cashback line some stores add is not a coupon or deal.
  const topOffer = store.offers?.find((offer) => offer.type !== "cashback")

  return (
    <article className="flex items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-violet-800 via-violet-800 to-indigo-900 p-4 text-white ring-1 ring-inset ring-white/10 sm:p-5 lg:absolute lg:inset-0 lg:flex-col lg:items-stretch lg:gap-3 lg:p-4">
      <div className="flex h-24 w-28 shrink-0 items-center justify-center rounded-xl bg-white p-3 shadow-lg shadow-violet-950/30 sm:h-28 sm:w-36 lg:order-2 lg:h-28 lg:w-full">
        <StoreLogo store={store} className="h-full w-full" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-start gap-2 lg:contents">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-slate-900 lg:order-1 lg:self-start">
          <Star aria-hidden="true" className="h-3.5 w-3.5 fill-slate-900 !bg-transparent" />
          Featured store
        </span>

        <div className="min-w-0 lg:order-3">
          <h3 className="flex items-center gap-1.5 text-lg font-semibold leading-tight text-white lg:text-xl">
            <span className="truncate">{store.name}</span>
            {store.isVerified && (
              <BadgeCheck aria-label="Verified store" className="h-5 w-5 shrink-0 text-emerald-300 !bg-transparent" />
            )}
          </h3>
          <p className="mt-0.5 text-sm text-violet-200">{store.categoryName}</p>
        </div>

        {topOffer ? (
          <div className="w-full rounded-xl bg-white/10 px-3 py-2.5 ring-1 ring-white/15 lg:order-4">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-violet-200">
              <span>Top offer</span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {offers} live
              </span>
            </div>
            <p className="mt-0.5 truncate text-base font-semibold lg:text-lg">{topOffer.discount}</p>
            <p className="line-clamp-1 text-sm text-violet-100">{topOffer.title}</p>
          </div>
        ) : (
          <p className="inline-flex items-center gap-2 text-sm text-violet-100 lg:order-4">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
            {offers} {offers === 1 ? "offer" : "offers"} live
          </p>
        )}

        <Link
          href={`/store/${store.slug}`}
          className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-violet-900 transition-colors hover:bg-violet-50 lg:order-5 lg:mt-auto ${FOCUS_RING}`}
        >
          Explore {store.name} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 !bg-transparent" />
        </Link>
      </div>
    </article>
  )
}

interface PopularStoresProps {
  stores: StoreItem[]
  title: string
}

/**
 * Popular stores: a featured store plus a paged grid of logo tiles.
 * Page 1 is fully server-rendered at the largest size; CSS trims it on smaller screens
 * until the exact page size is known in the browser.
 */
export function PopularStores({ stores, title }: PopularStoresProps) {
  const pageSize = usePageSize()
  const [page, setPage] = useState(0)

  const { featured, rest } = useMemo(() => {
    if (stores.length === 0) return { featured: null, rest: [] as StoreItem[] }
    const top = stores.reduce((best, store) => (getOfferCount(store) > getOfferCount(best) ? store : best), stores[0])
    return { featured: top, rest: stores.filter((store) => store.slug !== top.slug) }
  }, [stores])

  if (!featured) return null

  const pages = Math.max(1, Math.ceil(rest.length / pageSize))
  const current = Math.min(page, pages - 1)
  const visible = rest.slice(current * pageSize, (current + 1) * pageSize)

  return (
    <section id="stores" aria-labelledby="popular-stores-heading" className="section-block pt-0">
      <div className="flex items-center justify-between gap-4">
        <h2 id="popular-stores-heading" className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900 min-[420px]:text-xl sm:text-2xl">
          <span aria-hidden="true" className="h-6 w-1 shrink-0 rounded-full bg-violet-700" />
          {title}
        </h2>
        <Link
          href="/stores"
          className={`inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border-2 border-violet-700 px-4 text-sm font-semibold text-violet-700 transition-colors hover:bg-violet-50 ${FOCUS_RING}`}
        >
          All Stores <ChevronRight aria-hidden="true" className="h-4 w-4 !bg-transparent" />
        </Link>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-x-4 lg:gap-y-0">
        <div className="lg:relative lg:row-start-1 lg:min-h-[24rem]">
          <FeaturedStore store={featured} />
        </div>

        <ul className="grid grid-cols-3 content-start gap-2.5 sm:grid-cols-4 sm:gap-3 lg:col-start-2 lg:row-start-1 lg:grid-cols-5">
            {visible.map((store, index) => (
              <li
                key={store.slug}
                className={`flex ${index >= PAGE_SIZE.tablet ? "max-lg:hidden" : index >= PAGE_SIZE.phone ? "max-sm:hidden" : ""}`}
              >
                <StoreTileCard store={store} className="flex w-full" />
              </li>
            ))}
          </ul>

          {pages > 1 && (
            <div role="group" aria-label="Store pages" className="flex justify-center lg:col-start-2 lg:mt-3">
              {Array.from({ length: pages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPage(index)}
                  aria-label={`Page ${index + 1} of ${pages}`}
                  aria-current={index === current ? "true" : undefined}
                  className={`flex h-6 min-w-6 items-center justify-center rounded-full ${FOCUS_RING}`}
                >
                  <span
                    className={`h-2 rounded-full transition-all ${index === current ? "w-6 bg-violet-700" : "w-2 bg-slate-300"}`}
                  />
                </button>
              ))}
            </div>
          )}
      </div>
    </section>
  )
}
