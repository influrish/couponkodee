import { SectionHeader } from "@/components/section-header"

export interface HowItWorksStep {
  title: string
  description: string
}

interface HowItWorksProps {
  title: string
  description?: string
  steps: HowItWorksStep[]
  className?: string
}

/** Three short steps in a row, separated by hairlines rather than boxed cards. */
export function HowItWorks({ title, description, steps, className = "" }: HowItWorksProps) {
  if (steps.length === 0) return null
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className={className}>
      <SectionHeader id="how-it-works-heading" title={title} description={description} />
      <ol className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t border-slate-300 pt-4">
            <span className="text-sm font-semibold text-violet-700">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-1 text-md font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
