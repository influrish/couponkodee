import { sealCodes } from "@/lib/code-seal"
import Link from "@/components/localized-link"
import { getStoreOffers } from "@/lib/stores-data"
import { getDbStores } from "@/lib/db-stores"
import { getCashbackVisibility } from "@/lib/cms-settings"
import { Breadcrumb } from "@/components/breadcrumb"
import { CouponsExplorer, CouponItem } from "@/components/coupons-explorer"
import {
  ChevronRight,
  Scissors,
} from "lucide-react"
import { mergeOffers, relationSlug, slugifyMerchant } from "@/lib/offer-merge"
import { getOfferCount } from "@/lib/offer-count"
import { StoreTile } from "@/components/store-tile"
import { FaqSection } from "@/components/faq-section"
import { RelatedGuides } from "@/components/related-guides"
import { SeoCopyBlock } from "@/components/seo-copy-block"
import { getPageMetadata, getRequestMetaContext } from "@/lib/seo-meta"
import { PAGE_FAQS, PAGE_INTRO, SEO_SECTIONS } from "@/lib/text"

export const generateMetadata = () => getPageMetadata("coupons")

// ISR revalidation
export const revalidate = 60

export default async function CouponsPage() {
  const isCashbackEnabled = await getCashbackVisibility()
  const stores = await getDbStores(isCashbackEnabled)
  const context = await getRequestMetaContext(isCashbackEnabled)

  // 1. Gather all coupon offers from static stores data
  const staticCoupons: CouponItem[] = stores.flatMap((store) => {
    const offers = store.offers || getStoreOffers(store)
    return offers
      .filter((o) => o.type === "coupon" || Boolean(o.code))
      .map((offer) => ({
        id: offer.id,
        title: offer.title,
        description: offer.description,
        merchant: store.name,
        merchantSlug: store.slug,
        code: offer.code,
        discount: offer.discount,
        type: "coupon" as const,
        affiliateUrl: offer.affiliateUrl,
        isVerified: offer.isVerified,
        category: store.category,
        countries: offer.countries || store.countries,
      }))
  })

  // 2. Fetch coupon offers from Payload CMS if active
  let dbCoupons: CouponItem[] = []
  try {
    const { getPayloadClient } = await import("@/src/lib/payload")
    const payload = await getPayloadClient()
    const couponsResult = await payload.find({
      collection: "coupon-offers",
      where: { isActive: { equals: true } },
      limit: 100,
      sort: ["-sortOrder", "-createdAt"],
    })

    dbCoupons = couponsResult.docs.map((c: any) => ({
      id: String(c.id),
      title: c.title,
      description: c.description,
      merchant: c.merchant || "Featured Store",
      merchantSlug: c.merchantSlug || relationSlug(c.store) || slugifyMerchant(c.merchant),
      code: c.code,
      discount: c.discount || "Verified Code",
      type: "coupon" as const,
      affiliateUrl: c.affiliateUrl || "https://google.com",
      isVerified: c.isVerified ?? true,
      category: c.category || "electronics",
      countries: Array.isArray(c.countries) && c.countries.length > 0 ? c.countries : ["IN"],
    }))
  } catch (err) {
    console.warn("Unable to load coupon offers from CMS, showing store data only:", err)
  }

  // Deduplicate: DB coupons take priority
  const allCoupons = mergeOffers([dbCoupons, staticCoupons], (c) => String(c.code || c.title || ""))
  const couponStores = stores.filter((s) => s.hasCoupons).slice(0, 8)

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        variant="bar"
        items={[
          { label: "Home", href: "/" },
          { label: "Coupons", href: "/coupons" },
        ]}
      />

      <div className="container py-8">
        {/* Page Header */}
        <section className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 text-purple-800 px-3 py-1 text-xs font-semibold tracking-normal mb-3">
            <Scissors className="h-3.5 w-3.5" />
            Promo Codes &amp; Vouchers
          </div>
          <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">{PAGE_INTRO.coupons.h1(context)}</h1>
          <p className="mt-2 text-md text-slate-700 leading-relaxed">{PAGE_INTRO.coupons.lead(context)}</p>
        </section>

        {/* Popular Stores for Coupons */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold tracking-normal text-slate-500">
              Top Stores with Active Codes:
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
            {couponStores.map((store) => (
              <StoreTile key={store.slug} store={store} />
            ))}
          </div>
        </section>

        {/* Coupons Explorer Component */}
        <CouponsExplorer
          initialCoupons={sealCodes(allCoupons)}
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
        <SeoCopyBlock section={SEO_SECTIONS.coupons(context)} />
        <FaqSection faqs={PAGE_FAQS.coupons(context)} />
        <RelatedGuides slugs={["how-coupon-codes-work", "promo-code-not-working", "stack-coupons-and-cashback"]} />
      </div>
    </div>
  )
}
