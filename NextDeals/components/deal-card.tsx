"use client"

import { useState } from "react"
import { BadgeCheck } from "lucide-react"
import { getBrandLogo } from "@/lib/brand-logos"
import { CouponModal } from "@/components/coupon-modal"
import { GetDealButton } from "@/components/get-deal-button"

interface DealCardProps {
  product: {
    id: string
    title: string
    shortDescription?: string | null
    brand?: string | null
    pricing?: {
      originalPrice?: number | null
      currentPrice?: number | null
      discountPercentage?: number | null
    } | null
    affiliateUrl: string
    merchant: string
    images?: Array<{
      image?: any
      alt?: string | null
    }> | null
  }
}

const merchantPills: Record<string, string> = {
  amazon: "Amazon",
  flipkart: "Flipkart",
  myntra: "Myntra",
  ajio: "Ajio",
  nykaa: "Nykaa",
  swiggy: "Swiggy",
  makemytrip: "MakeMyTrip",
  samsung: "Samsung",
  boat: "boAt Lifestyle",
  dominos: "Domino's Pizza",
  other: "Featured Store",
}

export function DealCard({ product }: DealCardProps) {
  if (
    /cashback/i.test(product.title) ||
    /cashback/i.test(product.shortDescription || "")
  ) {
    return null
  }
  return <DealCardContent product={product} />
}

function DealCardContent({ product }: DealCardProps) {
  const merchantKey = product.merchant?.toLowerCase() || "other"
  const merchantName = merchantPills[merchantKey] || product.merchant || "Featured Partner"
  const logo = getBrandLogo(product.merchant || merchantKey)
  const [logoError, setLogoError] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const dealUrl = `/out?url=${encodeURIComponent(product.affiliateUrl)}&merchant=${encodeURIComponent(merchantKey)}`

  const handleCardClick = () => {
    if (isModalOpen) return
    setIsModalOpen(true)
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
              {merchantName}
            </span>
          </div>

          {/* 2. Brand Logo (Height 1.5 cm = ~57px, original aspect ratio, centered) */}
          <div className="flex items-center justify-center my-2 min-h-[57px] h-[57px] w-full">
            {logo && !logoError ? (
              <span className="h-[57px] max-h-[57px] w-auto max-w-[130px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async"
                  src={logo}
                  alt={merchantName}
                  className="h-[57px] w-auto max-w-[130px] object-contain select-none"
                  onError={() => setLogoError(true)}
                />
              </span>
            ) : (
              <span className="h-[57px] w-[57px] rounded-xl bg-purple-100 text-purple-700 font-bold text-xl flex items-center justify-center shadow-2xs">
                {merchantName.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          {/* 3. Offer Details / Title (Centered, 2-line consistent height) */}
          <div className="flex items-center justify-center w-full min-h-[2.4rem]">
            <h3 className="text-xs font-semibold text-slate-800 leading-snug line-clamp-2 text-center">
              {product.title}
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
                    alt={merchantName}
                    className="h-full w-full object-contain"
                    onError={() => setLogoError(true)}
                  />
                </span>
              ) : (
                <span className="h-11 w-11 rounded-xl bg-purple-100 text-purple-700 font-bold text-base flex items-center justify-center shadow-2xs shrink-0">
                  {merchantName.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="text-base font-bold text-slate-900 truncate tracking-tight">
                {merchantName}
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
              {product.title}
            </h3>
          </div>

          {/* Desktop Description */}
          <div className="mt-1.5 flex-1 min-h-[2.25rem] flex items-start">
            <p className="text-xs text-slate-700 leading-relaxed line-clamp-2">
              {product.shortDescription || "Special limited-time verified discount on top products from this store."}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Single action: go to the deal */}
      <div className="mt-2.5 sm:mt-4" onClick={(event) => event.stopPropagation()}>
        <GetDealButton href={dealUrl} merchant={merchantName} />
      </div>

      {/* Deal Details Modal */}
      {isModalOpen && (
        <CouponModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          coupon={{
            title: product.title,
            code: "",
            merchant: merchantName,
            discount: product.pricing?.discountPercentage ? `${product.pricing.discountPercentage}% OFF` : null,
            description: product.shortDescription,
            affiliateUrl: product.affiliateUrl,
            isVerified: true,
          }}
        />
      )}
    </article>
  )
}
