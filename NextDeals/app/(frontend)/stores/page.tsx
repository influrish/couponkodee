import { sealCodes } from "@/lib/code-seal"
import { getDbStores } from "@/lib/db-stores"
import { getCashbackVisibility } from "@/lib/cms-settings"
import { Breadcrumb } from "@/components/breadcrumb"
import { StoresExplorer } from "@/components/stores-explorer"
import { Sparkles } from "lucide-react"
import { FaqSection } from "@/components/faq-section"
import { JsonLd } from "@/components/json-ld"
import { RelatedGuides } from "@/components/related-guides"
import { SeoCopyBlock } from "@/components/seo-copy-block"
import { isEntityInCountry } from "@/lib/countries-data"
import { getPageMetadata, getRequestMetaContext } from "@/lib/seo-meta"
import { buildItemListJsonLd } from "@/lib/structured-data"
import { PAGE_FAQS, PAGE_INTRO, SEO_SECTIONS } from "@/lib/text"

export const generateMetadata = () => getPageMetadata("stores")

// ISR revalidation
export const revalidate = 60

export default async function StoresPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const initialSearch = (Array.isArray(q) ? q[0] : q)?.slice(0, 100) || ""
  const isCashbackEnabled = await getCashbackVisibility()
  const stores = await getDbStores(isCashbackEnabled)
  const context = await getRequestMetaContext(isCashbackEnabled)
  const regionStores = stores.filter((s) => isEntityInCountry(s.countries, s.slug, context.countryCode))
  const region = context.countryCode.toLowerCase()

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* 1. Breadcrumb Bar */}
      <Breadcrumb
        variant="bar"
        items={[
          { label: "Home", href: "/" },
          { label: "All Stores", href: "/stores" },
        ]}
      />

      <div className="container py-8">
        {/* 2. All Stores Title + Short Description */}
        <section className="mb-8 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 text-purple-800 px-3 py-1 text-xs font-semibold tracking-normal mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            Complete Store Directory
          </div>
          <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">{PAGE_INTRO.stores.h1(context)}</h1>
          <p className="mt-2 text-md text-slate-700 leading-relaxed">{PAGE_INTRO.stores.lead(context, regionStores.length)}</p>
        </section>

        {/* 3. Stores Explorer (Search, Categories, Filters, Alphabet, Grid, Load More) */}
        <StoresExplorer stores={sealCodes(stores)} initialSearch={initialSearch} />

        {/* 4. Explainer, FAQs and guides (copy lives in lib/text.ts) */}
        <SeoCopyBlock section={SEO_SECTIONS.stores(context)} />
        <FaqSection faqs={PAGE_FAQS.stores(context)} />
        <RelatedGuides slugs={["how-coupon-codes-work", "check-online-store-is-legit", "compare-deals-before-you-buy"]} />
        <JsonLd
          data={buildItemListJsonLd(
            PAGE_INTRO.stores.h1(context),
            regionStores.map((store) => ({ name: store.name, href: `/store/${store.slug}` })),
            region,
          )}
        />
      </div>
    </div>
  )
}

