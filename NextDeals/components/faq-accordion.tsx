import { ChevronDown } from "lucide-react"
import type { FaqItem } from "@/lib/text"

/**
 * Question list built on native <details>, so it works without JavaScript and
 * stays a server component. Plain divided rows: the questions are the content.
 */
export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-left marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 [&::-webkit-details-marker]:hidden">
            <span className="text-md font-medium text-slate-900 group-hover:text-violet-700">{faq.question}</span>
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 !bg-transparent"
            />
          </summary>
          <p className="max-w-2xl pb-4 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}
