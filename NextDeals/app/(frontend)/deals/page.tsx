import { sealCodes } from "@/lib/code-seal"
import Link from "@/components/localized-link"
import { getStoreOffers } from "@/lib/stores-data"
import { getDbStores } from "@/lib/db-stores"
import { getCashbackVisibility } from "@/lib/cms-settings"
import { Breadcrumb } from "@/components/breadcrumb"
import { DealsExplorer, DealOfferItem } from "@/components/deals-explorer"
import {
  ChevronRight,
  Flame,
} from "lucide-react"
import { mergeOffers, relationSlug, slugifyMerchant } from "@/lib/offer-merge"
import { getOfferCount } from "@/lib/offer-count"
import { StoreTile } from "@/components/store-tile"
import { FaqSection } from "@/components/faq-section"
import { RelatedGuides } from "@/components/related-guides"
import { SeoCopyBlock } from "@/components/seo-copy-block"
import { getPageMetadata, getRequestMetaContext } from "@/lib/seo-meta"
import { PAGE_FAQS, PAGE_INTRO, SEO_SECTIONS } from "@/lib/text"

export const generateMetadata = () => getPageMetadata("deals")

// ISR revalidation
export const revalidate = 60

export default async function DealsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const initialSearch = (Array.isArray(q) ? q[0] : q)?.slice(0, 100) || ""
  const isCashbackEnabled = await getCashbackVisibility()
  const stores = await getDbStores(isCashbackEnabled)
  const context = await getRequestMetaContext(isCashbackEnabled)

  // 1. Gather all store offers from static data
  const staticOffers: DealOfferItem[] = stores.flatMap((store) => {
    const offers = store.offers || getStoreOffers(store)
    return offers.map((offer) => ({
      id: offer.id,
      title: offer.title,
      description: offer.description,
      merchant: store.name,
      merchantSlug: store.slug,
      code: offer.code,
      discount: offer.discount,
      type: offer.type,
      affiliateUrl: offer.affiliateUrl,
      isVerified: offer.isVerified,
      category: store.category,
      countries: offer.countries || store.countries,
    }))
  })

  // 2. Fetch any database products/deals from Payload (if active)
  let dbOffers: DealOfferItem[] = []
  try {
    const { getPayloadClient } = await import("@/src/lib/payload")
    const payload = await getPayloadClient()
    const productsResult = await payload.find({
      collection: "products",
      where: { "status.isActive": { equals: true } },
      limit: 50,
      sort: ["-status.isFeatured", "-createdAt"],
    })

    dbOffers = productsResult.docs.map((p: any) => ({
      id: String(p.id),
      title: p.title,
      description: p.shortDescription,
      merchant: p.merchant || "Featured Store",
      merchantSlug: relationSlug(p.store) || slugifyMerchant(p.merchant),
      discount: p.pricing?.discountPercentage ? `${p.pricing.discountPercentage}% OFF` : "Deal",
      type: "deal" as const,
      affiliateUrl: p.affiliateUrl || "https://google.com",
      isVerified: Boolean(p.status?.isVerified ?? true),
      category: typeof p.category === "object" ? p.category?.slug : p.category || "electronics",
      countries: Array.isArray(p.countries) && p.countries.length > 0 ? p.countries : ["IN"],
    }))
  } catch (err) {
    console.warn("Unable to load products from CMS, showing store data only:", err)
  }

  // Combine and deduplicate: DB deals take priority
  const allOffers = mergeOffers([dbOffers, staticOffers], (d) => String(d.title || ""))

  // Extract popular stores for the top strip
  const popularStores = stores.filter((s) => s.isPopular).slice(0, 8)

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        variant="bar"
        items={[
          { label: "Home", href: "/" },
          { label: "Deals", href: "/deals" },
        ]}
      />

      <div className="container py-8">
        {/* Page Header */}
        <section className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-semibold tracking-normal mb-3">
            <Flame className="h-3.5 w-3.5" />
            Top Price Drops &amp; Offers
          </div>
          <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">{PAGE_INTRO.deals.h1(context)}</h1>
          <p className="mt-2 text-md text-slate-700 leading-relaxed">{PAGE_INTRO.deals.lead(context)}</p>
        </section>

        {/* Popular Stores Quick Strip */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold tracking-normal text-slate-500">
              Popular Stores for Deals:
            </span>
            <Link
              href="/stores"
              className="text-xs font-bold text-purple-700 hover:underline flex items-center gap-1"
            >
              <span>All Stores</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {popularStores.map((store) => (
              <StoreTile key={store.slug} store={store} />
            ))}
          </div>
        </section>

        {/* Interactive Deals & Coupons Explorer */}
        <DealsExplorer
          initialSearch={initialSearch}
          initialOffers={sealCodes(isCashbackEnabled ? allOffers : allOffers.filter((o) => o.type !== "cashback"))}
          stores={stores.map((s) => ({
            name: s.name,
            slug: s.slug,
            initial: s.initial,
            bg: s.bg,
            offersCount: getOfferCount(s),
            countries: s.countries,
          }))}
        />

                {/* Explainer, FAQs and guides (copy lives in lib/text.ts) */}
        <SeoCopyBlock section={SEO_SECTIONS.deals(context)} />
        <FaqSection faqs={PAGE_FAQS.deals(context)} />
        <RelatedGuides slugs={["compare-deals-before-you-buy", "best-time-to-find-deals", "how-coupon-codes-work"]} />
      </div>
    </div>
  )
}
