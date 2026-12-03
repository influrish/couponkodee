"use client"

import { useState, useRef, useEffect } from "react"
import { BadgeCheck, ExternalLink } from "lucide-react"
import { getBrandLogo } from "@/lib/brand-logos"
import { CouponModal } from "@/components/coupon-modal"
import { CouponRevealButton } from "@/components/coupon-reveal-button"

export interface CouponCardProps {
  coupon: {
    id: string
    title: string
    description?: string | null
    merchant: string
    code: string
    discount?: string | null
    affiliateUrl: string
    isVerified?: boolean | null
    expiresAt?: string | null
    countries?: string[]
  }
}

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

// Cashback offers are rendered by CashbackCard, never as coupons.
export function CouponCard({ coupon }: CouponCardProps) {
  if (
    /cashback/i.test(coupon.title) ||
    /cashback/i.test(coupon.description || "") ||
    /cashback/i.test(coupon.discount || "")
  ) {
    return null
  }
  return <CouponCardContent coupon={coupon} />
}

function CouponCardContent({ coupon }: CouponCardProps) {
  const [copied, setCopied] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const copyResetTimerRef = useRef<NodeJS.Timeout | null>(null)
  const logo = getBrandLogo(coupon.merchant)
  const discountBadge = getDiscountBadge(coupon.discount, coupon.title)

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current)
    }
  }, [])

  const redirectUrl = `/out?url=${encodeURIComponent(coupon.affiliateUrl || "https://google.com")}&merchant=${encodeURIComponent(
    coupon.merchant || "store"
  )}&code=${encodeURIComponent(coupon.code)}`

  const handleCopyAndShop = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    if (coupon.code && typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(coupon.code).catch(() => {})
    }
    setCopied(true)
    if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current)
    copyResetTimerRef.current = setTimeout(() => setCopied(false), 3500)
    setIsModalOpen(true)

    // Open store in another tab / new page
    if (typeof window !== "undefined") {
      window.open(redirectUrl, "_blank", "noopener,noreferrer")
    }
  }

  const handleCardClick = () => {
    if (isModalOpen) return
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <article
      onClick={handleCardClick}
      className="group surface-card flex flex-col justify-between h-full p-3 sm:p-5 cursor-pointer"
    >
      <div className="flex-1 flex flex-col">
        {/* ==================== MOBILE LAYOUT (< 640px) ==================== */}
        <div className="sm:hidden flex flex-col items-center text-center">
          {/* 1. Brand Name (Centered, prominent, matching reference spacing) */}
          <div className="flex items-center justify-center w-full">
            <span className="text-base font-extrabold text-slate-900 tracking-tight truncate text-center">
              {coupon.merchant}
            </span>
          </div>

          {/* 2. Brand Logo (Height 1.5 cm = ~57px, original aspect ratio, centered) */}
          <div className="flex items-center justify-center my-2 min-h-[57px] h-[57px] w-full">
            {logo && !logoError ? (
              <span className="h-[57px] max-h-[57px] w-auto max-w-[130px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async"
                  src={logo}
                  alt={coupon.merchant}
                  className="h-[57px] w-auto max-w-[130px] object-contain select-none"
                  onError={() => setLogoError(true)}
                />
              </span>
            ) : (
              <span className="h-[57px] w-[57px] rounded-xl bg-purple-100 text-purple-700 font-bold text-xl flex items-center justify-center shadow-2xs">
                {coupon.merchant.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          {/* 3. Offer Details / Title (Centered, 2-line consistent height) */}
          <div className="flex items-center justify-center w-full min-h-[2.4rem]">
            <h3 className="text-xs font-semibold text-slate-800 leading-snug line-clamp-2 text-center">
              {cleanOfferTitle(coupon.title, coupon.discount)}
            </h3>
          </div>
        </div>

        {/* ==================== DESKTOP LAYOUT (>= 640px) UNTOUCHED ==================== */}
        <div className="hidden sm:flex sm:flex-col sm:flex-1">
          {/* Desktop Brand Header */}
          <div className="flex items-center justify-between gap-2.5 pb-3.5 border-b border-slate-100">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {logo && !logoError ? (
                <span className="h-11 w-11 surface-logo flex items-center justify-center p-1.5 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async"
                    src={logo}
                    alt={coupon.merchant}
                    className="h-full w-full object-contain"
                    onError={() => setLogoError(true)}
                  />
                </span>
              ) : (
                <span className="h-11 w-11 rounded-xl bg-purple-100 text-purple-700 font-bold text-base flex items-center justify-center shadow-2xs shrink-0">
                  {coupon.merchant.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="text-base font-bold text-slate-900 truncate tracking-tight">
                {coupon.merchant}
              </span>
            </div>

            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              <span>Verified</span>
            </span>
          </div>

          {/* Desktop Offer Title */}
          <div className="mt-3.5 min-h-[2.5rem] flex items-start">
            <h3 className="text-md font-bold text-slate-900 group-hover:text-purple-700 transition-colors leading-snug tracking-tight line-clamp-2">
              {coupon.title}
            </h3>
          </div>

          {/* Desktop Description */}
          <div className="mt-1.5 flex-1 min-h-[2.25rem] flex items-start">
            <p className="text-xs text-slate-700 leading-relaxed line-clamp-2">
              {coupon.description || "Apply this coupon code at checkout to unlock savings on your order."}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Actions: reveal and copy the code, or go straight to the store */}
      <div className="mt-2.5 sm:mt-4" onClick={(event) => event.stopPropagation()}>
        {coupon.code ? (
          <CouponRevealButton code={coupon.code} merchant={coupon.merchant} revealed={copied} onReveal={handleCopyAndShop} />
        ) : (
          <a
            href={redirectUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex h-12 w-full items-center justify-center rounded-xl bg-violet-700 text-sm font-semibold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
          >
            Get deal
          </a>
        )}
        <a
          href={redirectUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-1.5 flex min-h-10 items-center justify-center gap-1 rounded-lg text-sm font-semibold text-violet-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-700"
        >
          Visit store <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 !bg-transparent" />
        </a>
        <span role="status" className="sr-only">
          {copied ? "Code copied. The store opened in a new tab." : ""}
        </span>
      </div>

      {/* Coupon Modal */}
      <CouponModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        coupon={{
          title: coupon.title,
          code: coupon.code,
          merchant: coupon.merchant,
          discount: coupon.discount,
          description: coupon.description,
          affiliateUrl: coupon.affiliateUrl,
          isVerified: coupon.isVerified ?? true,
        }}
      />
    </article>
  )
}
