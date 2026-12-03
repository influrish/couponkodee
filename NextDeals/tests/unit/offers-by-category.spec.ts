import { describe, expect, it } from "vitest"
import { buildCategoryTabs, formatOfferBadge, formatValidTill } from "@/lib/offers-by-category"
import type { StoreItem, StoreOffer } from "@/lib/stores-data"

const store = (slug: string, category: StoreItem["category"]) =>
  ({ id: slug, name: slug, slug, category, affiliateUrl: `https://${slug}.test` }) as StoreItem

const offer = (id: string, discount: string, extra: Partial<StoreOffer> = {}): StoreOffer => ({
  id,
  title: `Offer ${id}`,
  discount,
  type: "deal",
  affiliateUrl: "https://x.test",
  isVerified: true,
  ...extra,
})

describe("buildCategoryTabs", () => {
  const stores = [store("a", "electronics"), store("b", "electronics"), store("c", "fashion")]
  const offers: Record<string, StoreOffer[]> = {
    a: [offer("a1", "10% OFF"), offer("a2", "50% OFF")],
    b: [offer("b1", "30% OFF")],
    c: [offer("c1", "20% OFF", { type: "cashback" })],
  }
  const getOffers = (s: StoreItem) => offers[s.slug] ?? []

  it("alternates between stores and leads with each store's strongest offer", () => {
    const [tab] = buildCategoryTabs(stores, getOffers, { perTab: 6, includeCashback: true })
    expect(tab.offers.map((o) => o.id)).toEqual(["a-a2", "b-b1", "a-a1"])
    expect(tab.total).toBe(3)
  })

  it("caps each tab at the configured size but reports the full total", () => {
    const [tab] = buildCategoryTabs(stores, getOffers, { perTab: 2, includeCashback: true })
    expect(tab.offers).toHaveLength(2)
    expect(tab.total).toBe(3)
  })

  it("drops cashback offers when cashback is switched off, and the empty category with them", () => {
    const tabs = buildCategoryTabs(stores, getOffers, { perTab: 6, includeCashback: false })
    expect(tabs.map((t) => t.slug)).toEqual(["electronics"])
  })

  it("skips categories hidden in the CMS", () => {
    const tabs = buildCategoryTabs(stores, getOffers, { perTab: 6, includeCashback: true, hiddenCategories: ["electronics"] })
    expect(tabs.map((t) => t.slug)).toEqual(["fashion"])
  })

  it("leaves out expired offers", () => {
    const expired = { a: [offer("old", "90% OFF", { expiresAt: "2020-01-01" })] }
    const tabs = buildCategoryTabs([store("a", "electronics")], (s) => expired[s.slug as "a"], {
      perTab: 6,
      includeCashback: true,
      now: new Date("2026-12-03"),
    })
    expect(tabs).toEqual([])
  })
})

describe("formatOfferBadge", () => {
  it("prefixes a bare percentage with UPTO", () => expect(formatOfferBadge("80%")).toBe("UPTO 80% OFF"))
  it("keeps wording that already says flat or extra", () => expect(formatOfferBadge("Extra 5% Off")).toBe("EXTRA 5% OFF"))
  it("returns null for placeholder text", () => expect(formatOfferBadge("DEAL")).toBeNull())
})

describe("formatValidTill", () => {
  it("uses day first for India", () => expect(formatValidTill("2026-12-10", "IN")).toBe("10 Dec 2026"))
  it("uses month first for the US", () => expect(formatValidTill("2026-12-10", "US")).toBe("Dec 10, 2026"))
  it("returns null when there is no valid date", () => expect(formatValidTill("nope", "IN")).toBeNull())
})
