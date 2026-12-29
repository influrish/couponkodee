"use client"

import { HeroSlidingBanners } from "@/components/hero-sliding-banners"
import { type HeroBannerItem } from "@/lib/cms-types"

interface HomeHeroProps {
  heroSettings?: {
    title?: string
    autoSlideInterval?: number
    showOfficialBadge?: boolean
    bannerHoverPause?: boolean
    banners?: HeroBannerItem[]
  }
}

const DEFAULT_HEADING = "Instant Verified Coupons & Exclusive Deals"

export function HomeHero({ heroSettings }: HomeHeroProps) {
  const title = heroSettings?.title
  const heading = title && !title.toLowerCase().includes("cashback") ? title : DEFAULT_HEADING

  return (
    <section className="px-2 pt-3 pb-4 sm:pb-8">
      {/* Banners are the visual hero; the heading stays for search engines and screen readers */}
      <h1 className="sr-only">{heading}</h1>
      <HeroSlidingBanners
        customBanners={heroSettings?.banners}
        autoSlideInterval={heroSettings?.autoSlideInterval}
        showOfficialBadge={heroSettings?.showOfficialBadge}
        bannerHoverPause={heroSettings?.bannerHoverPause}
      />
    </section>
  )
}
