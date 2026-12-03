import type { Metadata } from "next"
import { headers } from "next/headers"
import Link from "@/components/localized-link"
import { Breadcrumb } from "@/components/breadcrumb"
import { JsonLd } from "@/components/json-ld"
import { GUIDES } from "@/lib/guides"
import { DEFAULT_REGION } from "@/lib/regions"
import { withSocialPreview } from "@/lib/seo-meta"
import { buildItemListJsonLd } from "@/lib/structured-data"
import { GUIDES_INDEX_COPY } from "@/lib/text"

export async function generateMetadata(): Promise<Metadata> {
  return withSocialPreview({ title: GUIDES_INDEX_COPY.title, description: GUIDES_INDEX_COPY.description }, "/guides")
}

export default async function GuidesPage() {
  const region = (await headers()).get("x-region") || DEFAULT_REGION

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      <Breadcrumb
        variant="bar"
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
        ]}
      />
      <JsonLd
        data={buildItemListJsonLd(
          "CouponKodee guides",
          GUIDES.map((g) => ({ name: g.title, href: `/guides/${g.slug}` })),
          region,
        )}
      />

      <div className="container py-8">
        <section className="mx-auto mb-10 max-w-3xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900">{GUIDES_INDEX_COPY.h1}</h1>
          <p className="mt-3 text-md leading-relaxed text-slate-700">{GUIDES_INDEX_COPY.lead}</p>
        </section>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="surface-card block h-full p-5"
              >
                <h2 className="text-lg font-semibold text-slate-900">{guide.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-purple-700">Read the guide</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
