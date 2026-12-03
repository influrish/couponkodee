"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Check, ChevronDown, Globe2, Search, X } from "lucide-react"
import { useCountry } from "@/components/country-context"
import { CountryFlag } from "@/components/country-flag"
import type { CountryInfo } from "@/lib/countries-data"

const MOBILE_QUERY = "(max-width: 639px)"
const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"

interface CountrySelectorProps {
  compact?: boolean
  fullWidth?: boolean
  className?: string
}

interface CountryPickerProps {
  countries: CountryInfo[]
  active: CountryInfo
  autoFocusSearch: boolean
  onSelect: (code: string) => void
}

/** True on phones. Phones get a bottom sheet, larger screens get a popover under the button. */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY)
    const update = () => setIsMobile(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return isMobile
}

/** Search box, country list and active-region footer, shared by the popover and the sheet. */
function CountryPicker({ countries, active, autoFocusSearch, onSelect }: CountryPickerProps) {
  const [search, setSearch] = useState("")

  const results = useMemo(() => {
    const query = search.toLowerCase().trim()
    if (!query) return countries
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.code.toLowerCase().includes(query) ||
        c.currencyCode.toLowerCase().includes(query) ||
        c.nativeName?.toLowerCase().includes(query),
    )
  }, [countries, search])

  return (
    <>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500 !bg-transparent" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search country or currency"
          aria-label="Search country or currency"
          autoFocus={autoFocusSearch}
          className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-900 transition-colors placeholder:text-slate-500 focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
        />
      </div>

      <ul className="mt-3 max-h-[min(26rem,55dvh)] space-y-1.5 overflow-y-auto overscroll-contain pr-1">
        {results.map((c) => {
          const isSelected = c.code === active.code
          return (
            <li key={c.code}>
              <button
                type="button"
                onClick={() => onSelect(c.code)}
                aria-current={isSelected ? "true" : undefined}
                className={`flex min-h-14 w-full items-center gap-4 rounded-2xl border px-4 py-2.5 text-left transition-colors ${FOCUS_RING} ${
                  isSelected
                    ? "border-violet-200 bg-violet-50"
                    : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                }`}
              >
                <CountryFlag code={c.code} size="xl" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-base font-semibold text-slate-900">{c.name}</span>
                  <span className="block truncate text-sm text-slate-600">
                    {c.currencyCode} ({c.currency})
                  </span>
                </span>
                {isSelected ? (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-700 text-white">
                    <Check aria-hidden="true" className="h-4 w-4 stroke-[3] !bg-transparent" />
                  </span>
                ) : (
                  <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
                    {c.code}
                  </span>
                )}
              </button>
            </li>
          )
        })}
        {results.length === 0 && (
          <li className="px-4 py-8 text-center text-base text-slate-600">No country matches &quot;{search}&quot;.</li>
        )}
      </ul>
    </>
  )
}

export function CountrySelector({ compact = false, fullWidth = false, className = "" }: CountrySelectorProps) {
  const { country, countries, setCountry } = useCountry()
  const [isOpen, setIsOpen] = useState(false)
  const isMobile = useIsMobile()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setIsOpen(false)
    triggerRef.current?.focus()
  }, [])

  const handleSelect = (code: string) => {
    setCountry(code)
    close()
  }

  // Close on Escape, and on an outside click for the popover.
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    const onPointerDown = (event: MouseEvent) => {
      if (!isMobile && rootRef.current && !rootRef.current.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("mousedown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("mousedown", onPointerDown)
    }
  }, [isOpen, isMobile, close])

  // Lock page scroll while the bottom sheet is open.
  useEffect(() => {
    if (!isOpen || !isMobile) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen, isMobile])

  const triggerClass = fullWidth
    ? "flex w-full items-center justify-between gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-3 text-left"
    : `inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white font-semibold text-slate-800 shadow-xs transition-colors hover:border-violet-300 hover:bg-slate-50 ${
        compact ? "min-h-10 px-3 text-sm" : "min-h-11 px-4 text-sm"
      }`

  return (
    <div className={`relative ${fullWidth ? "w-full" : ""} ${className}`} ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`Region: ${country.name}. Change region`}
        className={`${triggerClass} ${FOCUS_RING}`}
      >
        <CountryFlag code={country.code} size="md" />
        <span>{fullWidth ? country.name : country.code}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-slate-500 transition-transform !bg-transparent ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && !isMobile && (
        <div
          role="dialog"
          aria-label="Choose your region"
          className={`absolute z-50 mt-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 ${
            fullWidth ? "left-0 right-0" : "right-0 w-[26rem]"
          }`}
        >
          <p className="mb-3 flex items-center gap-2 px-1 text-sm font-semibold text-slate-900">
            <Globe2 aria-hidden="true" className="h-4 w-4 text-violet-700 !bg-transparent" />
            Choose your region
          </p>
          <CountryPicker countries={countries} active={country} autoFocusSearch onSelect={handleSelect} />
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 px-1 pt-3 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              Active: <strong className="text-slate-900">{country.name}</strong>
            </span>
            <span className="font-semibold text-emerald-700">{country.badge}</span>
          </div>
        </div>
      )}

      {/* The header is blurred, which would trap a fixed sheet inside it, so the sheet mounts on <body>. */}
      {isOpen &&
        isMobile &&
        createPortal(
          <div className="fixed inset-0 z-[100]">
            <button
              type="button"
              aria-label="Close region picker"
              onClick={close}
              className="absolute inset-0 bg-slate-950/55 motion-safe:animate-in motion-safe:fade-in"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Choose your region"
              className="absolute inset-x-0 bottom-0 max-h-[88dvh] rounded-t-3xl bg-white px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-2xl motion-safe:animate-in motion-safe:slide-in-from-bottom"
            >
              <div aria-hidden="true" className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300" />
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">Choose your region</p>
                  <p className="text-sm text-slate-600">Coupons and prices adjust to your country.</p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700 ${FOCUS_RING}`}
                >
                  <X aria-hidden="true" className="h-5 w-5 !bg-transparent" />
                </button>
              </div>
              <CountryPicker countries={countries} active={country} autoFocusSearch={false} onSelect={handleSelect} />
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
