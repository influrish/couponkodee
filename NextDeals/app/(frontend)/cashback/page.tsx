import { sealCodes } from "@/lib/code-seal"
import { notFound } from "next/navigation"
import Link from "@/components/localized-link"
import { getDbStores } from "@/lib/db-stores"
import { getCashbackVisibility } from "@/lib/cms-settings"
import { Breadcrumb } from "@/components/breadcrumb"
import { CashbackExplorer } from "@/components/cashback-explorer"
import { CashbackCard } from "@/components/cashback-card"
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Percent,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react"
import { FaqSection } from "@/components/faq-section"
import { RelatedGuides } from "@/components/related-guides"
import { SeoCopyBlock } from "@/components/seo-copy-block"
import { getPageMetadata, getRequestMetaContext } from "@/lib/seo-meta"
import { CASHBACK_FAQS, CASHBACK_PAGE, PAGE_INTRO, SEO_SECTIONS } from "@/lib/text"

export const generateMetadata = () => getPageMetadata("cashback")

// ISR revalidation
export const revalidate = 60

export default async function CashbackPage() {
  const isCashbackEnabled = await getCashbackVisibility()
  if (!isCashbackEnabled) {
    notFound()
  }

  const stores = await getDbStores()
  const context = await getRequestMetaContext(true)
  const cashbackStores = stores.filter((s) => s.hasCashback && s.cashbackRate)

  // Fetch Payload cashback offers if available
  let dbCashbackOffers: any[] = []
  try {
    const { getPayloadClient } = await import("@/src/lib/payload")
    const payload = await getPayloadClient()
    const cashbacksResult = await payload.find({
      collection: "cashback-offers",
      where: { isActive: { equals: true } },
      limit: 6,
      sort: "-createdAt",
    })
    dbCashbackOffers = cashbacksResult.docs
  } catch {
    // fallback
  }

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        variant="bar"
        items={[
          { label: "Home", href: "/" },
          { label: "Cashback", href: "/cashback" },
        ]}
      />

      <div className="container py-8">
        {/* 1. HERO CASHBACK BANNER */}
        <section className="mb-10 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 p-6 sm:p-10 md:p-12 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/50 px-3.5 py-1 text-xs font-semibold tracking-normal text-emerald-200 mb-4 backdrop-blur-sm">
              <Zap className="h-3.5 w-3.5" />
              {CASHBACK_PAGE.pill}
            </div>
            <h1 className="text-5xl font-semibold tracking-tight leading-tight">{PAGE_INTRO.cashback.h1(context)}</h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100 leading-relaxed">{PAGE_INTRO.cashback.lead()}</p>

            {/* Quick Proof Badges */}
            <ul className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-emerald-100">
              {CASHBACK_PAGE.badges.map((badge) => (
                <li key={badge} className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-300" /> {badge}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2. HOW CASHBACK WORKS (4 Simple Steps) */}
        <section className="mb-12">
          <div className="text-center max-w-xl mx-auto mb-8">
            <p className="text-xs font-semibold tracking-normal text-emerald-700">{CASHBACK_PAGE.stepsKicker}</p>
            <h2 className="text-2xl font-semibold text-slate-900 mt-1">{CASHBACK_PAGE.stepsTitle}</h2>
            <p className="text-md text-slate-600 mt-1">{CASHBACK_PAGE.stepsLead}</p>
          </div>

          <ol className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {CASHBACK_PAGE.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-center">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 font-semibold text-lg flex items-center justify-center mx-auto mb-3">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-sm text-slate-900 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. FEATURED CASHBACK DEALS (from DB if available) */}
        {dbCashbackOffers.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs font-semibold tracking-normal text-emerald-700">
                  Top offers
                </p>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Featured Cashback Deals Today
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {dbCashbackOffers.map((offer) => (
                <CashbackCard key={offer.id} offer={sealCodes(offer)} />
              ))}
            </div>
          </section>
        )}

        {/* 4. CASHBACK STORES EXPLORER */}
        <section className="mb-14">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-normal text-emerald-700">
              Explore partners
            </p>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Stores Offering Cashback ({cashbackStores.length})
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Click &ldquo;Activate&rdquo; to start your cashback session and redirect to the merchant.
            </p>
          </div>

          <CashbackExplorer stores={sealCodes(cashbackStores)} />
        </section>

        {/* 5. Explainer, FAQs and guides (copy lives in lib/text.ts) */}
        <SeoCopyBlock section={SEO_SECTIONS.cashback(context)} />
        <FaqSection title={CASHBACK_PAGE.faqTitle} faqs={CASHBACK_FAQS} />
        <RelatedGuides slugs={["stack-coupons-and-cashback", "how-coupon-sites-make-money", "how-we-check-offers"]} />
      </div>
    </div>
  )
}
