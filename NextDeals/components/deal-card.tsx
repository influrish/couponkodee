"use client"

import { useState } from "react"
import { CardBrand } from "@/components/card-brand"
import { BadgeCheck } from "lucide-react"
import { useStoreLogo } from "@/components/store-logo-context"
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
  const logo = useStoreLogo(product.merchant || merchantKey)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const dealUrl = `/out?url=${encodeURIComponent(product.affiliateUrl)}&merchant=${encodeURIComponent(merchantKey)}`

  const handleCardClick = () => {
    if (isModalOpen) return
    // Every way into the offer opens the store, so the affiliate cookie is always set
    window.open(dealUrl, "_blank", "noopener,noreferrer")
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
          <div className="my-2 flex w-full items-center justify-center">
            <CardBrand name={merchantName} logo={logo} variant="stacked" />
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
            <CardBrand name={merchantName} logo={logo} variant="header" />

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
        <GetDealButton href={dealUrl} merchant={merchantName} onClick={() => setIsModalOpen(true)} />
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
