import type { CopySection } from "@/lib/text"

/** Short explainer under a listing: heading on the left, copy on the right, optional steps as a plain list. */
export function SeoCopyBlock({ section, className = "" }: { section: CopySection; className?: string }) {
  const points = section.points ?? []

  return (
    <section aria-labelledby="about-heading" className={`mt-12 border-t border-slate-200 pt-8 ${className}`}>
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-12">
        <h2 id="about-heading" className="text-2xl font-semibold tracking-tight text-slate-900 lg:col-span-4">
          {section.heading}
        </h2>
        <div className="space-y-3 lg:col-span-8">
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-3xl text-sm leading-relaxed text-slate-600">
              {paragraph}
            </p>
          ))}
          {points.length > 0 && (
            <ol className="grid gap-x-8 gap-y-4 pt-3 sm:grid-cols-3">
              {points.map((point, index) => (
                <li key={point.title}>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {index + 1}. {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{point.text}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
