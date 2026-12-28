"use client"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { Check, ExternalLink, X } from "lucide-react"
import { CouponModalSubscribe } from "@/components/coupon-modal-subscribe"
import { useRevealedCode } from "@/components/use-revealed-code"
import { copyCode } from "@/lib/sealed-code"
import { useStoreLogo } from "@/components/store-logo-context"

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"

export interface CouponModalData {
  title: string
  code?: string | null
  merchant: string
  discount?: string | null
  description?: string | null
  affiliateUrl: string
  isVerified?: boolean
  terms?: string | null
}

interface CouponModalProps {
  isOpen: boolean
  onClose: () => void
  coupon: CouponModalData | null
}

export function CouponModal({ isOpen, onClose, coupon }: CouponModalProps) {
  const [copied, setCopied] = useState(false)
  const [failedLogo, setFailedLogo] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const copyResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current)
    }
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  const logo = useStoreLogo(coupon?.merchant || "")

  const revealed = useRevealedCode(coupon?.code || "", isOpen)

  // Prevent scrolling without layout shift when modal is open and handle Esc key
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    document.addEventListener("keydown", handleKeyDown)
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const originalPaddingRight = document.body.style.paddingRight
    const originalOverflow = document.body.style.overflow

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
    }
  }, [isOpen, onClose])

  if (!isOpen || !coupon || !mounted) return null

  const hasCode = Boolean(coupon.code && coupon.code.trim().length > 0)
  const redirectUrl = `/out?url=${encodeURIComponent(
    coupon.affiliateUrl || "#"
  )}&merchant=${encodeURIComponent(coupon.merchant || "store")}${
    hasCode ? `&code=${encodeURIComponent(coupon.code!)}` : ""
  }`

  const handleCopy = () => {
    if (coupon.code) copyCode(coupon.code)
    setCopied(true)
    if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current)
    copyResetTimerRef.current = setTimeout(() => setCopied(false), 4000)
  }

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coupon-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 animate-in fade-in duration-200"
      onClick={(e) => {
        e.stopPropagation()
        onClose()
      }}
    >
      <div
        className="relative my-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 ${FOCUS_RING}`}
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center px-6 pb-6 pt-8 text-center">
          {logo && logo !== failedLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt={coupon.merchant} className="h-16 w-36 object-contain" onError={() => setFailedLogo(logo)} />
          ) : (
            <span className="text-xl font-extrabold text-slate-900">{coupon.merchant}</span>
          )}

          <h2 id="coupon-modal-title" className="mt-4 text-lg font-bold leading-snug text-slate-900">
            {coupon.title}
          </h2>

          <p className="mt-2 text-sm text-slate-700">
            {hasCode ? "Copy the code and use it at " : "No code needed. Shop at "}
            <a href={redirectUrl} target="_blank" rel="sponsored noopener noreferrer" className={`rounded font-semibold text-violet-700 hover:underline ${FOCUS_RING}`}>
              {coupon.merchant}
            </a>
          </p>

          {hasCode ? (
            <div className="mt-4 flex w-full max-w-xs items-center gap-2 rounded-full border-2 border-dashed border-slate-300 bg-slate-50 py-1 pl-5 pr-1">
              <span className="min-w-0 flex-1 select-all break-all font-mono text-base font-bold tracking-widest text-slate-900">
                {revealed.code}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-5 text-sm font-semibold text-white transition-colors ${FOCUS_RING} ${
                  copied ? "bg-emerald-600" : "bg-violet-700 hover:bg-violet-800"
                }`}
              >
                {copied && <Check aria-hidden="true" className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          ) : (
            <a href={redirectUrl} target="_blank" rel="sponsored noopener noreferrer" className={`mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-violet-700 px-6 text-sm font-semibold text-white hover:bg-violet-800 ${FOCUS_RING}`}>
              Go to store
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          )}

          {revealed.hasFailed && (
            <p role="alert" className="mt-2 text-xs font-semibold text-rose-700">
              We could not load this code. Close this window and try again.
            </p>
          )}

          {coupon.description && <p className="mt-4 text-xs leading-relaxed text-slate-600">{coupon.description}</p>}
        </div>

        <CouponModalSubscribe />
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
