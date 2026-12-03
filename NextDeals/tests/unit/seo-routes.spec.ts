import { describe, expect, it, vi } from "vitest"

vi.mock("@/lib/db-stores", () => ({
  getDbStores: vi.fn().mockResolvedValue([{ slug: "amazon" }, { slug: "nike" }]),
}))

vi.mock("@/lib/cms-settings", () => ({ getCashbackVisibility: vi.fn().mockResolvedValue(false) }))

import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import { buildSiteGraph } from "@/lib/structured-data"

describe("robots", () => {
  it("blocks CMS, API and tracking paths and points to the sitemap", () => {
    const result = robots()
    const rule = Array.isArray(result.rules) ? result.rules[0] : result.rules
    expect(rule.disallow).toEqual(expect.arrayContaining(["/admin", "/api/", "/out"]))
    expect(result.sitemap).toMatch(/\/sitemap\.xml$/)
  })
})

describe("sitemap", () => {
  it("lists every store in every region with hreflang alternates", async () => {
    const entries = await sitemap()
    const urls = entries.map((e) => e.url)
    expect(urls.some((u) => u.endsWith("/us/store/amazon"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/global/store/nike"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/cashback"))).toBe(false)
    expect(urls.some((u) => u.endsWith("/in/guides"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/global/guides/how-coupon-codes-work"))).toBe(true)
    expect(new Set(urls).size).toBe(urls.length)
    const alternates = entries[0].alternates?.languages as Record<string, string>
    expect(alternates["x-default"]).toContain("/global")
    expect(alternates["en-GB"]).toContain("/uk")
  })
})

describe("buildSiteGraph", () => {
  it("links the WebSite to the Organization and targets the regional store search", () => {
    const graph = buildSiteGraph("us")["@graph"]
    const site = graph.find((n) => n["@type"] === "WebSite") as { publisher: { "@id": string }; potentialAction: { target: { urlTemplate: string } } }
    expect(site.publisher["@id"]).toMatch(/#organization$/)
    expect(site.potentialAction.target.urlTemplate).toContain("/us/stores?q={search_term_string}")
  })
})
