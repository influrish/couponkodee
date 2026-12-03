import Link from "@/components/localized-link"
import { FaqAccordion } from "@/components/faq-accordion"
import { JsonLd } from "@/components/json-ld"
import { SectionHeader } from "@/components/section-header"
import { buildFaqJsonLd } from "@/lib/structured-data"
import type { FaqItem } from "@/lib/text"

interface FaqSectionProps {
  title?: string
  /** One line under the title. */
  subtitle?: string
  faqs: FaqItem[]
  className?: string
}

/**
 * FAQ block with a compact intro and a divided list of questions.
 * The FAQPage markup is emitted from the same items, so markup and page always match.
 */
export function FaqSection({ title = "Frequently asked questions", subtitle, faqs, className = "mt-12" }: FaqSectionProps) {
  if (faqs.length === 0) return null
  return (
    <section id="faqs" aria-labelledby="faq-heading" className={className}>
      <JsonLd data={buildFaqJsonLd(faqs)} />
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeader id="faq-heading" title={title} description={subtitle} />
          <p className="mt-4 text-sm text-slate-600">
            Still stuck?{" "}
            <Link href="/contact" className="font-medium text-violet-700 underline underline-offset-4 hover:text-violet-900">
              Contact us
            </Link>
          </p>
        </div>
        <div className="lg:col-span-8">
          <FaqAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  )
}
