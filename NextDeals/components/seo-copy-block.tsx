import type { CopySection } from "@/lib/text"

/** Explainer card under a listing: a heading, short paragraphs and an optional 3-step list. */
export function SeoCopyBlock({ section, className = "" }: { section: CopySection; className?: string }) {
  return (
    <section className={`mt-16 border-t border-slate-200 pt-10 ${className}`}>
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h2 className="mb-3 text-2xl font-semibold text-slate-900">{section.heading}</h2>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mb-4 text-sm leading-relaxed text-slate-700 sm:text-md">
            {paragraph}
          </p>
        ))}
        {section.points && section.points.length > 0 && (
          <ol className="grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 sm:grid-cols-3">
            {section.points.map((point, index) => (
              <li key={point.title} className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">
                  {index + 1}. {point.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">{point.text}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
