import { describe, expect, it, vi } from "vitest"

vi.mock("next/headers", () => ({ headers: vi.fn() }))
vi.mock("@/lib/cms-settings", () => ({ getCashbackVisibility: vi.fn() }))

import { COUNTRIES } from "@/lib/countries-data"
import { buildMetaContext } from "@/lib/seo-meta"
import { CASHBACK_FAQS, PAGE_FAQS, PAGE_INTRO, SEO_SECTIONS } from "@/lib/text"

const REGIONS = COUNTRIES.map((c) => c.code.toLowerCase())

describe("visible FAQs", () => {
  for (const page of ["home", "stores", "coupons", "deals"] as const) {
    it(`${page} has 5 to 6 FAQs with unique questions`, () => {
      const faqs = PAGE_FAQS[page](buildMetaContext("in", true))
      expect(faqs.length).toBeGreaterThanOrEqual(5)
      expect(faqs.length).toBeLessThanOrEqual(6)
      expect(new Set(faqs.map((f) => f.question)).size).toBe(faqs.length)
    })

    it(`${page} FAQs do not mention cashback while cashback is off`, () => {
      const text = JSON.stringify(PAGE_FAQS[page](buildMetaContext("us", false))).toLowerCase()
      expect(text).not.toContain("cashback")
    })
  }
})

describe("page copy", () => {
  it("never uses em dashes or invented statistics", () => {
    const parts: unknown[] = [CASHBACK_FAQS]
    for (const region of REGIONS) {
      const ctx = buildMetaContext(region, true)
      parts.push(
        PAGE_INTRO.stores.h1(ctx),
        PAGE_INTRO.coupons.lead(ctx),
        PAGE_INTRO.deals.lead(ctx),
        PAGE_INTRO.categories.lead(ctx),
        PAGE_INTRO.cashback.lead(),
        SEO_SECTIONS.home(ctx),
        SEO_SECTIONS.stores(ctx),
        SEO_SECTIONS.coupons(ctx),
        SEO_SECTIONS.deals(ctx),
        SEO_SECTIONS.categories(ctx),
        SEO_SECTIONS.cashback(ctx),
        PAGE_FAQS.coupons(ctx),
      )
    }
    const text = JSON.stringify(parts)
    expect(text).not.toContain("—")
    expect(text).not.toMatch(/\d+\s?%|\d+\+|100%|million/i)
  })

  it("names the currency and country for a regional page and stays generic for global", () => {
    const india = SEO_SECTIONS.coupons(buildMetaContext("in", true)).paragraphs.join(" ")
    expect(india).toContain("INR")
    expect(india).toContain("in India")
    const global = SEO_SECTIONS.coupons(buildMetaContext("global", true)).paragraphs.join(" ")
    expect(global).toContain("Pick your country")
  })

  it("gives every country its own heading on the coupons page", () => {
    const headings = REGIONS.map((r) => PAGE_INTRO.coupons.h1(buildMetaContext(r, true)))
    expect(new Set(headings).size).toBe(REGIONS.length)
  })

  it("counts stores in the stores lead without a plus sign", () => {
    expect(PAGE_INTRO.stores.lead(buildMetaContext("us", true), 12)).toContain("12 online stores")
  })
})
