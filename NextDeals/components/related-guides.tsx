import Link from "@/components/localized-link"
import { GUIDES, getGuide, type Guide } from "@/lib/guides"

interface RelatedGuidesProps {
  /** Slugs to show, in order. Defaults to the first three guides. */
  slugs?: string[]
  heading?: string
}

/** A short block of guide links for listing pages and the end of an article. */
export function RelatedGuides({ slugs, heading = "Guides to help you save" }: RelatedGuidesProps) {
  const guides: Guide[] = slugs
    ? slugs.map((slug) => getGuide(slug)).filter((g): g is Guide => Boolean(g))
    : GUIDES.slice(0, 3)
  if (guides.length === 0) return null

  return (
    <section className="mt-12" aria-labelledby="related-guides-heading">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h2 id="related-guides-heading" className="text-2xl font-semibold text-slate-900">
          {heading}
        </h2>
        <Link href="/guides" className="text-sm font-semibold text-purple-700 hover:underline">
          All guides
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="block h-full rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-purple-300"
            >
              <h3 className="text-md font-semibold text-slate-900">{guide.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{guide.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
