"use client"

import { useState, useRef, useEffect } from "react"
import { copyCode } from "@/lib/sealed-code"
import { CardBrand } from "@/components/card-brand"
import {
  ArrowRight,
  BadgeCheck,
  Zap,
} from "lucide-react"

export interface OfferData {
  id: string
  title: string
  description?: string | null
  merchant: string
  code?: string | null
  discount: string
  type?: "coupon" | "deal" | "cashback"
  affiliateUrl: string
  expiresAt?: string | null
  isVerified?: boolean | null
  countries?: string[]
}

interface StoreOfferCardProps {
  offer: OfferData
  /** "card" (grid tile, default) or "row" (full-width list item used on store pages). */
  variant?: "card" | "row"
  /** Marks the store's best offer in row layout. */
  featured?: boolean
}

/** Splits a badge like "10% OFF" or "FLAT ₹500" into a big amount and a small label for the row layout. */
function splitDiscount(badge: string, isCoupon: boolean): { amount: string; label: string } {
  const percent = badge.match(/\d+(?:\.\d+)?%/)
  if (percent) return { amount: percent[0], label: /cashback/i.test(badge) ? "CASHBACK" : "OFF" }
  const money = badge.match(/[₹$€£]\s*[\d,]+/)
  if (money) return { amount: money[0].replace(/\s+/g, ""), label: /cashback/i.test(badge) ? "CASHBACK" : "OFF" }
  if (/bogo/i.test(badge)) return { amount: "BOGO", label: "FREE" }
  return { amount: isCoupon ? "CODE" : "DEAL", label: "VERIFIED" }
}

import { useStoreLogo } from "@/components/store-logo-context"
import { CouponModal } from "@/components/coupon-modal"
import { CouponRevealButton } from "@/components/coupon-reveal-button"
import { GetDealButton } from "@/components/get-deal-button"
import { useCashbackVisibility } from "@/components/cashback-context"

function cleanOfferTitle(title: string, discount?: string | null): string {
  if (!title) return discount ? `${discount} Off` : "Special Discount Offer"
  return title
    .replace(/^(exclusive offer|limited time offer|coupon code|verified coupon|promo code|special offer)\s*[:\-–]\s*/i, "")
    .replace(/\s*\((?:terms and conditions apply|t&c apply|limited period)\)/i, "")
    .trim()
}

function getDiscountBadge(discount?: string | null, title?: string): string {
  if (discount && discount.trim()) {
    const d = discount.trim()
    return /off|save|cashback|bogo/i.test(d) ? d : `${d} OFF`
  }
  if (title) {
    const match = title.match(/(?:flat|extra|up to)?\s*[₹$€£]\s*[\d,]+(?:\s*off)?|(?:flat|extra|up to)?\s*\d+%\s*off|bogo\s*free/i)
    if (match) return match[0].trim()
  }
  return "Verified Offer"
}

export function StoreOfferCard({ offer, variant = "card", featured = false }: StoreOfferCardProps) {
  const isCashbackEnabled = useCashbackVisibility()
  const isCashback = offer.type === "cashback" || Boolean(offer.discount && offer.discount.toLowerCase().includes("cashback"))

  if (!isCashbackEnabled && (isCashback || /cashback/i.test(offer.title) || /cashback/i.test(offer.description || ""))) {
    return null
  }
  return <StoreOfferCardContent offer={offer} isCashback={isCashback} variant={variant} featured={featured} />
}

function StoreOfferCardContent({
  offer,
  isCashback,
  variant,
  featured,
}: StoreOfferCardProps & { isCashback: boolean }) {
  const [copied, setCopied] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const copyResetTimerRef = useRef<NodeJS.Timeout | null>(null)
  const isCoupon = Boolean(offer.code && offer.code.trim().length > 0) || offer.type === "coupon"
  const merchantName = offer.merchant || "Featured Partner"
  const logo = useStoreLogo(merchantName)
  const discountBadge = getDiscountBadge(offer.discount, offer.title)

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current)
    }
  }, [])

  // Generate tracking redirect link
  const redirectUrl = `/out?url=${encodeURIComponent(offer.affiliateUrl || "#")}&merchant=${encodeURIComponent(
    merchantName.toLowerCase()
  )}${offer.code ? `&code=${encodeURIComponent(offer.code)}` : ""}`

  const handleAction = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    if (isCoupon && offer.code) {
      copyCode(offer.code)
      setCopied(true)
      if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current)
      copyResetTimerRef.current = setTimeout(() => setCopied(false), 3500)
      setIsModalOpen(true)

      // Open store in another tab / new page
      if (typeof window !== "undefined") {
        window.open(redirectUrl, "_blank", "noopener,noreferrer")
      }
      return
    }

    // Direct deal or cashback - open store in another tab / new page
    if (!isCashback) setIsModalOpen(true)
    if (typeof window !== "undefined") {
      window.open(redirectUrl, "_blank", "noopener,noreferrer")
    }
  }

  const handleCardClick = () => {
    if (isModalOpen) return
    // Every way into the offer opens the store, so the affiliate cookie is always set
    handleAction()
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const modal = isModalOpen && (
    <CouponModal
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      coupon={{
        title: offer.title,
        code: offer.code || "",
        merchant: offer.merchant,
        discount: offer.discount,
        description: offer.description,
        affiliateUrl: offer.affiliateUrl,
        isVerified: offer.isVerified ?? true,
      }}
    />
  )

  if (variant === "row") {
    const { amount, label } = splitDiscount(discountBadge, isCoupon)
    const hasCode = Boolean(offer.code && offer.code.trim())
    const accent = isCashback ? "emerald" : "purple"

    return (
      <article
        onClick={handleCardClick}
        className={`group relative flex cursor-pointer flex-col gap-3 rounded-2xl border bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-950/5 sm:flex-row sm:items-center sm:gap-5 sm:p-5 ${
          featured ? "border-purple-300 ring-1 ring-purple-200" : "border-slate-200 hover:border-purple-300"
        }`}
      >
        {featured && (
          <span className="absolute -top-2.5 left-4 rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-semibold text-amber-950">
            Top offer
          </span>
        )}

        <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center sm:gap-4">
          {/* Discount box: the number shoppers scan for */}
          <div
            className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed text-center sm:h-20 sm:w-20 ${
              accent === "emerald" ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-purple-300 bg-purple-50 text-purple-700"
            }`}
          >
            <span className="text-lg font-black leading-none sm:text-2xl">{amount}</span>
            <span className="mt-1 text-2xs font-bold tracking-wider">{label}</span>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-md font-bold leading-snug text-slate-900 transition-colors group-hover:text-purple-700 sm:text-base">
              {isCoupon ? cleanOfferTitle(offer.title, offer.discount) : offer.title}
            </h3>
            {offer.description && (
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{offer.description}</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
              {offer.isVerified !== false && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verified
                </span>
              )}
              <span>{isCashback ? "Cashback" : hasCode ? "Coupon code" : "Deal, no code needed"}</span>
            </div>
          </div>
        </div>

        <div className="shrink-0 sm:w-48">
          {hasCode ? (
            <CouponRevealButton code={offer.code!} merchant={merchantName} revealed={copied} onReveal={handleAction} />
          ) : (
            <button
              type="button"
              onClick={handleAction}
              className={`flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-sm font-bold text-white shadow-sm transition-all active:scale-[0.98] ${
                isCashback ? "bg-emerald-600 hover:bg-emerald-700" : "bg-purple-700 hover:bg-purple-800"
              }`}
            >
              {isCashback ? "Activate Cashback" : "Get Deal"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}
        </div>

        {modal}
      </article>
    )
  }

  return (
    <article
      onClick={handleCardClick}
      className="group surface-card flex flex-col justify-between h-full p-3 sm:p-5 cursor-pointer"
    >
      <div className="flex-1 flex flex-col">
        {/* ==================== MOBILE LAYOUT FOR ALL OFFER CARDS (< 640px) ==================== */}
        <div className="sm:hidden flex flex-col items-center text-center">
          <div className="my-2 flex w-full items-center justify-center">
            <CardBrand name={merchantName} logo={logo} variant="stacked" />
          </div>

          {/* 3. Offer Details / Title (Centered, 2-line consistent height) */}
          <div className="flex items-center justify-center w-full min-h-[2.4rem]">
            <h3 className="text-xs font-semibold text-slate-800 leading-snug line-clamp-2 text-center">
              {isCoupon ? cleanOfferTitle(offer.title, offer.discount) : offer.title}
            </h3>
          </div>
        </div>

        {/* ==================== DESKTOP LAYOUT (>= 640px) UNTOUCHED ==================== */}
        <div className="hidden sm:flex sm:flex-col sm:flex-1">
          {/* Desktop Brand Header */}
          <div className="flex items-center justify-between gap-2.5 pb-3.5 border-b border-slate-100">
            <CardBrand name={merchantName} logo={logo} variant="header" />

            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              <span>Verified</span>
            </span>
          </div>

          {/* Desktop Offer Title */}
          <div className="mt-3.5 min-h-[2.5rem] flex items-start">
            <h3 className="text-md font-bold text-slate-900 group-hover:text-purple-700 transition-colors leading-snug tracking-tight line-clamp-2">
              {offer.title}
            </h3>
          </div>

          {/* Desktop Description */}
          <div className="mt-1.5 flex-1 min-h-[2.25rem] flex items-start">
            <p className="text-xs text-slate-700 leading-relaxed line-clamp-2">
              {offer.description || (isCoupon ? "Apply this verified promo code at checkout to save instantly." : "Click below to activate this verified store offer and discount.")}
            </p>
          </div>
        </div>

      </div>

      {/* 4. Action: reveal a coupon code, or a single "Get deal" button */}
      <div className="mt-2.5 sm:mt-4" onClick={(event) => event.stopPropagation()}>
        {isCoupon && offer.code ? (
          <>
            <CouponRevealButton code={offer.code} merchant={merchantName} revealed={copied} onReveal={handleAction} />
            <span role="status" className="sr-only">
              {copied ? "Code copied. The store opened in a new tab." : ""}
            </span>
          </>
        ) : isCashback ? (
          <button
            type="button"
            onClick={handleAction}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <Zap aria-hidden="true" className="h-4 w-4 shrink-0" />
            Activate Cashback &amp; Shop
          </button>
        ) : (
          <GetDealButton href={redirectUrl} merchant={merchantName} onClick={() => setIsModalOpen(true)} />
        )}
      </div>

      {/* Pop of Code / Offer Details Modal */}
      {modal}
    </article>
  )
}
