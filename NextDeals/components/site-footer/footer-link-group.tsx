"use client"

import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"
import Link from "@/components/localized-link"
import type { FooterData } from "@/lib/cms-types"

type FooterColumn = FooterData["columns"][number]

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
const LINK_CLASS = `inline-block rounded py-1.5 text-sm text-slate-300 transition-colors hover:text-white ${FOCUS_RING}`

/**
 * One footer link column. On phones the title is a button that expands the list
 * (a compact accordion); from the sm breakpoint up the list is always visible
 * under a plain heading, so nothing is hidden on larger screens.
 */
export function FooterLinkGroup({ column }: { column: FooterColumn }) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  return (
    <div className="border-b border-white/10 sm:border-0">
      <h3 className="sm:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className={`flex min-h-12 w-full items-center justify-between text-left text-sm font-semibold text-white ${FOCUS_RING}`}
        >
          {column.title}
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 text-slate-400 transition-transform !bg-transparent ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <h3 className="hidden text-sm font-semibold text-white sm:block">{column.title}</h3>

      <ul id={panelId} className={`${isOpen ? "block" : "hidden"} pb-3 sm:mt-3 sm:block sm:pb-0`}>
        {column.links.map((link) => (
          <li key={`${column.title}-${link.label}`}>
            <Link
              href={link.url}
              target={link.openInNewTab ? "_blank" : undefined}
              rel={link.openInNewTab ? "noopener noreferrer" : undefined}
              className={`${LINK_CLASS} ${link.isHighlighted ? "font-semibold text-violet-300" : ""}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
