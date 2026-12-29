import Link from "@/components/localized-link"
import { BRAND_ASSETS } from "@/lib/brand-assets"

type BrandLogoSize = "sm" | "md" | "lg"
type BrandLogoTone = "dark" | "light"

export interface BrandLogoProps {
  brandName?: string
  brandHighlight?: string
  /** CMS-uploaded logo; replaces the mark and wordmark when set. */
  customLogoUrl?: string
  size?: BrandLogoSize
  /** "dark" = dark text for light backgrounds, "light" = white text for dark backgrounds. */
  tone?: BrandLogoTone
  href?: string
  className?: string
}

const SIZES: Record<BrandLogoSize, { mark: string; wordmark: string; gap: string; image: string }> = {
  sm: { mark: "h-6", wordmark: "h-5", gap: "gap-2", image: "h-7" },
  md: { mark: "h-7 sm:h-8", wordmark: "h-[22px] sm:h-[26px]", gap: "gap-2", image: "h-8 sm:h-9" },
  lg: { mark: "h-9", wordmark: "h-7", gap: "gap-2.5", image: "h-10" },
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

/** The ticket "%" mark. Decorative; pair it with text or a labelled link. */
export function BrandMark({ className = "" }: { className?: string }) {
  const { src, width, height } = BRAND_ASSETS.mark
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={width} height={height} className={`w-auto shrink-0 ${className}`} />
  )
}

export function BrandLogo({
  brandName = "Coupon",
  brandHighlight = "Kodee",
  customLogoUrl,
  size = "md",
  tone = "dark",
  href = "/",
  className = "",
}: BrandLogoProps) {
  const name = capitalize(brandName || "Coupon")
  const highlight = capitalize(brandHighlight || "Kodee")
  const sizes = SIZES[size]
  const wordmark = tone === "light" ? BRAND_ASSETS.wordmarkLight : BRAND_ASSETS.wordmark

  return (
    <Link
      href={href}
      aria-label={`${name}${highlight} home`}
      className={`inline-flex shrink-0 items-center rounded-lg ${sizes.gap} ${className}`}
    >
      {customLogoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={customLogoUrl} alt={`${name}${highlight}`} className={`${sizes.image} w-auto object-contain`} />
      ) : (
        <>
          <BrandMark className={sizes.mark} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={wordmark.src}
            alt=""
            width={wordmark.width}
            height={wordmark.height}
            className={`w-auto ${sizes.wordmark}`}
          />
        </>
      )}
    </Link>
  )
}
