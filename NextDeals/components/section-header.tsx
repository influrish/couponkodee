import type { ReactNode } from "react"

interface SectionHeaderProps {
  id?: string
  title: string
  description?: string
  /** Optional action aligned to the right on wide screens, such as a "View all" link. */
  action?: ReactNode
  className?: string
}

/** Left-aligned section title used by every block of the homepage and listing pages. */
export function SectionHeader({ id, title, description, action, className = "" }: SectionHeaderProps) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-2 ${className}`}>
      <div className="max-w-2xl">
        <h2 id={id} className="text-2xl font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        {description && <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  )
}
