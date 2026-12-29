"use client"

import { useState } from "react"
import { Pause, Play } from "lucide-react"
import { CouponCard, type CouponCardProps } from "@/components/coupon-card"

type Coupon = CouponCardProps["coupon"]

/** A row needs enough cards to be wider than a large screen, or the loop shows a gap. */
const MIN_CARDS_PER_ROW = 6
const SECONDS_PER_CARD = 7

function fillRow(coupons: Coupon[]): Coupon[] {
  const copies = Math.ceil(MIN_CARDS_PER_ROW / coupons.length)
  return Array.from({ length: copies }, () => coupons).flat()
}

// Repeated cards stay clickable but are skipped by the keyboard and screen readers
function skipInTabOrder(node: HTMLLIElement | null) {
  node?.querySelectorAll<HTMLElement>("a, button").forEach((element) => {
    element.tabIndex = -1
  })
}

function MarqueeRow({ coupons, reverse }: { coupons: Coupon[]; reverse: boolean }) {
  const cards = fillRow(coupons)
  // Two identical halves: sliding by exactly one half loops without a jump
  const loop = [...cards, ...cards]

  return (
    <div className="coupon-marquee-row">
      <ul
        className="coupon-marquee-track"
        style={{
          animationDuration: `${cards.length * SECONDS_PER_CARD}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {loop.map((coupon, index) => {
          const isRepeat = index >= coupons.length
          return (
            <li
              key={`${coupon.id}-${index}`}
              ref={isRepeat ? skipInTabOrder : undefined}
              aria-hidden={isRepeat || undefined}
              className={`coupon-marquee-item ${isRepeat ? "coupon-marquee-repeat" : ""}`}
            >
              <CouponCard coupon={coupon} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Coupon cards in two rows that slide in opposite directions. Pauses on hover and focus. */
export function CouponMarquee({ coupons }: { coupons: Coupon[] }) {
  const [isPaused, setIsPaused] = useState(false)
  const rows =
    coupons.length < 4
      ? [coupons]
      : [coupons.filter((_, index) => index % 2 === 0), coupons.filter((_, index) => index % 2 === 1)]

  return (
    <div className={`coupon-marquee ${isPaused ? "coupon-marquee--paused" : ""}`}>
      {rows.map((row, index) => (
        <MarqueeRow key={index} coupons={row} reverse={index % 2 === 1} />
      ))}
      <button
        type="button"
        onClick={() => setIsPaused((paused) => !paused)}
        aria-pressed={isPaused}
        className="coupon-marquee-toggle mx-auto mt-2 flex min-h-8 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 hover:border-violet-300 hover:text-violet-700"
      >
        {isPaused ? <Play aria-hidden="true" className="h-3.5 w-3.5" /> : <Pause aria-hidden="true" className="h-3.5 w-3.5" />}
        {isPaused ? "Play sliding" : "Pause sliding"}
      </button>
    </div>
  )
}
