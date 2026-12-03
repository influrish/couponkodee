import { ArrowRight } from "lucide-react"
import Link from "@/components/localized-link"
import { SectionHeader } from "@/components/section-header"
import { GUIDES, getGuide, type Guide } from "@/lib/guides"

interface RelatedGuidesProps {
  /** Slugs to show, in order. Defaults to the first three guides. */
  slugs?: string[]
  heading?: string
}

/** A short row of guide links for listing pages and the end of an article. */
export function RelatedGuides({ slugs, heading = "Guides to help you save" }: RelatedGuidesProps) {
  const guides: Guide[] = slugs
    ? slugs.map((slug) => getGuide(slug)).filter((g): g is Guide => Boolean(g))
    : GUIDES.slice(0, 3)
  if (guides.length === 0) return null

  return (
    <section className="mt-12" aria-labelledby="related-guides-heading">
      <SectionHeader
        id="related-guides-heading"
        title={heading}
        action={
          <Link href="/guides" className="text-sm font-medium text-violet-700 hover:underline">
            All guides
          </Link>
        }
      />
      <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-violet-300"
            >
              <h3 className="text-md font-semibold text-slate-900 group-hover:text-violet-700">{guide.title}</h3>
              <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">{guide.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-violet-700">
                Read guide <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 !bg-transparent" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
