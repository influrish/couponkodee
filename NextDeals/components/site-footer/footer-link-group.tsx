"use client"

import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"
import Link from "@/components/localized-link"
import { FOOTER_FOCUS_RING, FOOTER_LINK } from "@/components/site-footer/styles"
import type { FooterData } from "@/lib/cms-types"

type FooterColumn = FooterData["columns"][number]

const LINK_CLASS = `inline-block rounded py-1.5 text-sm ${FOOTER_LINK} ${FOOTER_FOCUS_RING}`

/**
 * One footer link column. On phones the title is a button that expands the list
 * (a compact accordion); from the sm breakpoint up the list is always visible
 * under a plain heading, so nothing is hidden on larger screens.
 */
export function FooterLinkGroup({ column }: { column: FooterColumn }) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  return (
    <div className="border-b border-slate-200 sm:border-0">
      <h3 className="sm:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className={`flex min-h-12 w-full items-center justify-between text-left text-sm font-medium text-slate-900 ${FOOTER_FOCUS_RING}`}
        >
          {column.title}
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 text-slate-500 transition-transform !bg-transparent ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <h3 className="hidden text-sm font-medium text-slate-900 sm:block">{column.title}</h3>

      <ul id={panelId} className={`${isOpen ? "block" : "hidden"} pb-3 sm:mt-3 sm:block sm:pb-0`}>
        {column.links.map((link) => (
          <li key={`${column.title}-${link.label}`}>
            <Link
              href={link.url}
              target={link.openInNewTab ? "_blank" : undefined}
              rel={link.openInNewTab ? "noopener noreferrer" : undefined}
              className={`${LINK_CLASS} ${link.isHighlighted ? "font-medium !text-violet-700" : ""}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
