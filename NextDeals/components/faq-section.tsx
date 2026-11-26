import { JsonLd } from "@/components/json-ld"
import { buildFaqJsonLd } from "@/lib/structured-data"
import type { FaqItem } from "@/lib/text"

/** Visible FAQ list. The FAQPage markup is emitted from the same items, so markup and page always match. */
export function FaqSection({ title = "Frequently asked questions", faqs }: { title?: string; faqs: FaqItem[] }) {
  if (faqs.length === 0) return null
  return (
    <section className="mt-12">
      <JsonLd data={buildFaqJsonLd(faqs)} />
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-5 text-center text-2xl font-semibold text-slate-900">{title}</h2>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs open:shadow-sm">
              <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900 marker:hidden">{faq.question}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
