import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { headers } from "next/headers"
import { Breadcrumb } from "@/components/breadcrumb"
import { GuideText } from "@/components/guide-text"
import { JsonLd } from "@/components/json-ld"
import { RelatedGuides } from "@/components/related-guides"
import { GUIDES, GUIDES_MODIFIED, GUIDES_PUBLISHED, getGuide } from "@/lib/guides"
import { DEFAULT_REGION } from "@/lib/regions"
import { fitTitle, withSocialPreview } from "@/lib/seo-meta"
import { buildArticleJsonLd } from "@/lib/structured-data"

interface GuidePageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return { title: "Guide not found | CouponKodee", robots: { index: false } }

  return withSocialPreview(
    {
      title: fitTitle([`${guide.title} | CouponKodee`, guide.title]),
      description: guide.description,
    },
    `/guides/${guide.slug}`,
  )
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const region = (await headers()).get("x-region") || DEFAULT_REGION

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      <Breadcrumb
        variant="bar"
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.title, href: `/guides/${guide.slug}` },
        ]}
      />
      <JsonLd
        data={buildArticleJsonLd({
          title: guide.title,
          description: guide.description,
          path: `/guides/${guide.slug}`,
          region,
          datePublished: GUIDES_PUBLISHED,
          dateModified: GUIDES_MODIFIED,
        })}
      />

      <article className="container py-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900">{guide.title}</h1>
          <p className="mt-2 text-xs text-slate-600">
            By CouponKodee. Last updated{" "}
            <time dateTime={GUIDES_MODIFIED}>
              {new Date(GUIDES_MODIFIED).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
            </time>
          </p>
          <p className="mt-5 text-lg leading-relaxed text-slate-800">
            <GuideText value={guide.summary} />
          </p>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-9">
              <h2 className="mb-3 text-2xl font-semibold text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-4 text-base leading-relaxed text-slate-700">
                  <GuideText value={paragraph} />
                </p>
              ))}
              {section.items && (
                <ul className="mb-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
                  {section.items.map((item) => (
                    <li key={item}>
                      <GuideText value={item} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mx-auto max-w-5xl">
          <RelatedGuides slugs={guide.related} heading="Keep reading" />
        </div>
      </article>
    </div>
  )
}
