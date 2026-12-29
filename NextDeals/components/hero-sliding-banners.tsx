"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import Link from "@/components/localized-link"
import { useCountry } from "@/components/country-context"
import { type HeroBannerItem } from "@/lib/cms-types"
import { getHeroSlides } from "@/lib/hero-banners"
import { withoutCashbackCopy } from "@/lib/footer-utils"
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useCashbackVisibility } from "@/components/cashback-context"

interface HeroSlidingBannersProps {
  customBanners?: HeroBannerItem[]
  autoSlideInterval?: number
  showOfficialBadge?: boolean
  bannerHoverPause?: boolean
}

// Must match the --per-view breakpoints of .hero-carousel in globals.css
function useSlidesPerView(): number {
  const [perView, setPerView] = useState(1)

  useEffect(() => {
    const tablet = window.matchMedia("(min-width: 768px)")
    const desktop = window.matchMedia("(min-width: 1024px)")
    const update = () => setPerView(desktop.matches ? 3 : tablet.matches ? 2 : 1)

    update()
    tablet.addEventListener("change", update)
    desktop.addEventListener("change", update)
    return () => {
      tablet.removeEventListener("change", update)
      desktop.removeEventListener("change", update)
    }
  }, [])

  return perView
}

const ARROW_CLASS =
  "absolute top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-12 sm:w-12 rounded-full bg-white text-purple-700 shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"

export function HeroSlidingBanners({
  customBanners,
  autoSlideInterval = 4500,
  showOfficialBadge = true,
  bannerHoverPause = true,
}: HeroSlidingBannersProps) {
  const { country } = useCountry()
  const isCashbackEnabled = useCashbackVisibility()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [failedBanners, setFailedBanners] = useState<Record<string, boolean>>({})
  const touchStartXRef = useRef<number | null>(null)

  const slides = useMemo(() => getHeroSlides(country, customBanners), [country, customBanners])

  const perView = useSlidesPerView()
  const positionCount = Math.max(1, slides.length - perView + 1)
  const activeSlide = Math.min(currentSlide, positionCount - 1)

  // Reset slide index and image-error state when country changes:
  // slide ids are index-based, so old failures would hide the new country's banners
  useEffect(() => {
    setCurrentSlide(0)
    setFailedBanners({})
  }, [country.code])

  // Auto-slide effect (configurable from admin, default 4500ms)
  useEffect(() => {
    const rawInterval = autoSlideInterval ?? 4500
    const intervalMs = rawInterval <= 60 ? rawInterval * 1000 : rawInterval

    if ((bannerHoverPause && isHovered) || positionCount <= 1) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % positionCount)
    }, intervalMs)

    return () => clearInterval(interval)
  }, [isHovered, positionCount, autoSlideInterval, bannerHoverPause])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % positionCount)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + positionCount) % positionCount)
  }

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartXRef.current - touchEndX

    if (diff > 40) {
      nextSlide()
    } else if (diff < -40) {
      prevSlide()
    }
    touchStartXRef.current = null
  }

  if (slides.length === 0) return null

  return (
    <div
      className="hero-carousel relative select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative">
        <div className="overflow-hidden">
          <div
            className={`hero-carousel-track flex transition-transform duration-500 ease-out motion-reduce:transition-none ${
              slides.length < perView ? "justify-center" : ""
            }`}
            style={{ "--slide-index": activeSlide } as React.CSSProperties}
          >
            {slides.map((slide, index) => {
              const isVisible = index >= activeSlide && index < activeSlide + perView

              return (
                <div key={slide.id} className="hero-carousel-slide" inert={!isVisible}>
                  <Link
                    href={slide.linkUrl}
                    className="hero-banner-track relative flex items-center justify-center overflow-hidden rounded-2xl shadow-md group/slide cursor-pointer bg-slate-900"
                    title={`${slide.storeName} - Visit Store`}
                  >
                    {!slide.bannerImage || failedBanners[slide.id] ? (
                      <div className="w-full h-full flex flex-col justify-between gap-2 py-4 sm:py-5 px-14 lg:px-16 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-900 text-white">
                        <div className="flex items-center gap-3">
                          {slide.storeLogo && (
                            <span className="h-9 w-9 shrink-0 rounded-xl bg-white p-1.5 shadow-md flex items-center justify-center">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={slide.storeLogo} alt="" className="h-full w-full object-contain" />
                            </span>
                          )}
                          <span className="text-sm font-extrabold truncate">{slide.storeName}</span>
                        </div>
                        <div>
                          <p className="text-lg font-extrabold leading-tight line-clamp-2">
                            {withoutCashbackCopy(slide.title, isCashbackEnabled)}
                          </p>
                          <p className="text-xs text-slate-300 mt-1 line-clamp-1">
                            {withoutCashbackCopy(slide.subtitle, isCashbackEnabled)}
                          </p>
                        </div>
                        <span className="self-start px-3 py-1 rounded-lg bg-purple-600 text-white font-bold text-xs">
                          Shop Now ↗
                        </span>
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={slide.bannerImage}
                        alt={`${slide.storeName} Official Offer Banner`}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover/slide:scale-[1.02]"
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority={index === 0 ? "high" : undefined}
                        onError={() => setFailedBanners((prev) => ({ ...prev, [slide.id]: true }))}
                      />
                    )}

                    {/* Official Offer Pill Tag */}
                    {showOfficialBadge && (
                      <div className="absolute top-2 right-2 sm:top-3 sm:right-3 inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-2xs sm:text-xs font-bold text-white border border-white/20 shadow-md pointer-events-none">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                        <span>Official Ongoing Offer</span>
                      </div>
                    )}
                  </Link>
                </div>
              )
            })}
          </div>
        </div>

        {positionCount > 1 && (
          <>
          {/* Floating Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              prevSlide()
            }}
            className={`${ARROW_CLASS} left-3 sm:left-5`}
            aria-label="Previous banner"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          {/* Floating Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              nextSlide()
            }}
            className={`${ARROW_CLASS} right-3 sm:right-5`}
            aria-label="Next banner"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          </>
        )}
      </div>

      {/* Slide indicators sit below the card, on the page background, so they never cover banner text */}
      {positionCount > 1 && (
        <div className="mt-3 flex flex-wrap items-center justify-center">
          {Array.from({ length: positionCount }, (_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setCurrentSlide(idx)
              }}
              className="group/dot inline-flex min-h-[24px] min-w-[24px] items-center justify-center p-1.5"
              aria-label={`Go to banner slide ${idx + 1}`}
              aria-current={activeSlide === idx ? "true" : undefined}
            >
              <span
                className={`block h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                  activeSlide === idx ? "w-5 sm:w-6 bg-purple-600" : "w-1.5 sm:w-2 bg-slate-300 group-hover/dot:bg-slate-400"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

