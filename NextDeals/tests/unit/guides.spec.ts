import { describe, expect, it } from "vitest"
import {
  GUIDES,
  GUIDE_LINK_TARGETS,
  collectGuideLinks,
  countGuideWords,
  getGuide,
  parseInline,
} from "@/lib/guides"


describe("guides data", () => {
  it("has at least eight guides with unique slugs", () => {
    expect(GUIDES.length).toBeGreaterThanOrEqual(8)
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length)
  })

  for (const guide of GUIDES) {
    describe(guide.slug, () => {
      it("has a title that fits in a search result once the brand is added", () => {
        expect(`${guide.title} | CouponKodee`.length).toBeLessThanOrEqual(60)
      })

      it("has a description of 70 to 160 characters", () => {
        expect(guide.description.length).toBeGreaterThanOrEqual(70)
        expect(guide.description.length).toBeLessThanOrEqual(160)
      })

      it("is at least 500 words long", () => {
        expect(countGuideWords(guide)).toBeGreaterThanOrEqual(500)
      })

      it("only links to pages that exist or to other guides", () => {
        for (const href of collectGuideLinks(guide)) {
          const isGuide = href.startsWith("/guides/") && Boolean(getGuide(href.replace("/guides/", "")))
          expect(isGuide || (GUIDE_LINK_TARGETS as readonly string[]).includes(href), `${guide.slug} links to ${href}`).toBe(true)
        }
      })

      it("lists related guides that exist and does not relate to itself", () => {
        expect(guide.related.length).toBeGreaterThan(0)
        for (const slug of guide.related) {
          expect(getGuide(slug), `${guide.slug} relates to missing ${slug}`).toBeDefined()
          expect(slug).not.toBe(guide.slug)
        }
      })

      it("contains no em dashes and no numeric statistics", () => {
        const text = JSON.stringify(guide)
        expect(text).not.toContain("—")
        expect(text).not.toMatch(/\d+(\.\d+)?\s?%/)
      })
    })
  }
})

describe("parseInline", () => {
  it("splits plain text and markdown-style links", () => {
    expect(parseInline("See [coupons](/coupons) now")).toEqual([
      { type: "text", text: "See " },
      { type: "link", text: "coupons", href: "/coupons" },
      { type: "text", text: " now" },
    ])
  })

  it("returns plain text unchanged", () => {
    expect(parseInline("no links")).toEqual([{ type: "text", text: "no links" }])
  })
})
