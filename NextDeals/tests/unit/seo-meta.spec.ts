import { describe, expect, it, vi } from "vitest"

vi.mock("next/headers", () => ({ headers: vi.fn() }))
vi.mock("@/lib/cms-settings", () => ({ getCashbackVisibility: vi.fn() }))

import { COUNTRIES } from "@/lib/countries-data"
import { buildPageMetadata, fitTitle } from "@/lib/seo-meta"
import { PAGE_COPY, type PageKey } from "@/lib/text"

const REGIONS = COUNTRIES.map((c) => c.code.toLowerCase())
const PAGES = Object.keys(PAGE_COPY) as PageKey[]
const REGIONAL_PAGES: PageKey[] = ["home", "stores", "coupons", "deals", "cashback", "categories"]

describe("page metadata for every page and country", () => {
  for (const page of PAGES) {
    for (const region of REGIONS) {
      it(`${page} in ${region} has a title of at most 60 and a description of 70 to 160 characters`, () => {
        const meta = buildPageMetadata(page, region, true)
        expect((meta.title as string).length).toBeLessThanOrEqual(60)
        expect(meta.title).toContain("CouponKodee")
        expect((meta.description as string).length).toBeGreaterThanOrEqual(70)
        expect((meta.description as string).length).toBeLessThanOrEqual(160)
      })
    }
  }

  for (const page of REGIONAL_PAGES) {
    it(`${page} has a different title and description in every country`, () => {
      const metas = REGIONS.map((r) => buildPageMetadata(page, r, true))
      expect(new Set(metas.map((m) => m.title)).size).toBe(REGIONS.length)
      expect(new Set(metas.map((m) => m.description)).size).toBe(REGIONS.length)
    })
  }

  it("does not mention cashback in the home copy while cashback is switched off", () => {
    const meta = buildPageMetadata("home", "us", false)
    expect(`${meta.title} ${meta.description}`.toLowerCase()).not.toContain("cashback")
  })

  it("points the social preview at the regional URL of the page", () => {
    const meta = buildPageMetadata("coupons", "uk", true)
    expect((meta.openGraph as { url: string }).url).toMatch(/\/uk\/coupons$/)
  })
})

describe("fitTitle", () => {
  it("returns the first candidate that fits in 60 characters", () => {
    const long = "A Very Long Store Name Coupons & Promo Codes: Up to 70% Off (November 2026) | CouponKodee"
    const short = "A Very Long Store Name Coupons | CouponKodee"
    expect(fitTitle([long, short])).toBe(short)
  })

  it("truncates the last candidate with an ellipsis when nothing fits", () => {
    const result = fitTitle(["x".repeat(80)])
    expect(result.length).toBe(60)
    expect(result.endsWith("…")).toBe(true)
  })
})
