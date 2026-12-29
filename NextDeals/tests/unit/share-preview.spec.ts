import { describe, expect, it } from "vitest"
import { isLinkPreviewAgent } from "@/lib/regions"
import { buildPageMetadata } from "@/lib/seo-meta"

describe("home page link preview", () => {
  it("shows worldwide wording with international brands for the global region", () => {
    const { openGraph } = buildPageMetadata("home", "global", false)

    expect(openGraph?.title).toBe("CouponKodee | Coupons & Deals Worldwide")
    expect(openGraph?.description).toContain("Amazon, Nike, AliExpress")
  })

  it("names the country and its own brands for a country region", () => {
    const { openGraph } = buildPageMetadata("home", "ae", false)

    expect(openGraph?.title).toBe("CouponKodee | Coupons & Deals in the UAE")
    expect(openGraph?.description).toContain("Amazon, Noon, Namshi")
  })
})

describe("isLinkPreviewAgent", () => {
  it.each(["WhatsApp/2.23.20 A", "facebookexternalhit/1.1 Facebot Twitterbot/1.0", "LinkedInBot/1.0"])(
    "recognises %s",
    (agent) => expect(isLinkPreviewAgent(agent)).toBe(true)
  )

  it("treats a normal browser or a missing header as a visitor", () => {
    expect(isLinkPreviewAgent("Mozilla/5.0 (Macintosh) Safari/605.1.15")).toBe(false)
    expect(isLinkPreviewAgent(null)).toBe(false)
  })
})
