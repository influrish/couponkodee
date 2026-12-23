import { describe, expect, it } from "vitest"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildItemListJsonLd,
  buildStoreJsonLd,
  toJsonLd,
} from "@/lib/structured-data"

describe("buildBreadcrumbJsonLd", () => {
  it("creates positioned items with absolute regional URLs", () => {
    const data = buildBreadcrumbJsonLd(
      [
        { label: "Home", href: "/" },
        { label: "Stores", href: "/stores" },
        { label: "Amazon", href: "/store/amazon" },
      ],
      "uk",
    )
    expect(data["@type"]).toBe("BreadcrumbList")
    expect(data.itemListElement.map((i) => i.position)).toEqual([1, 2, 3])
    expect(data.itemListElement[0].item).toMatch(/^https?:\/\/[^/]+\/uk$/)
    expect(data.itemListElement[2].item).toMatch(/\/uk\/store\/amazon$/)
  })
})

describe("buildFaqJsonLd", () => {
  it("maps each visible question to a Question with an accepted answer", () => {
    const data = buildFaqJsonLd([{ question: "Is it free?", answer: "Yes." }])
    expect(data["@type"]).toBe("FAQPage")
    expect(data.mainEntity[0]).toEqual({
      "@type": "Question",
      name: "Is it free?",
      acceptedAnswer: { "@type": "Answer", text: "Yes." },
    })
  })
})

describe("buildItemListJsonLd", () => {
  it("lists entries in order and respects the limit", () => {
    const entries = Array.from({ length: 5 }, (_, i) => ({ name: `Store ${i}`, href: `/store/s${i}` }))
    const data = buildItemListJsonLd("Stores", entries, "in", 3)
    expect(data.itemListElement).toHaveLength(3)
    expect(data.itemListElement[2].url).toMatch(/\/in\/store\/s2$/)
    expect(data.itemListElement[0].position).toBe(1)
  })
})

describe("buildArticleJsonLd", () => {
  it("uses the organization as author and publisher, with no person or rating fields", () => {
    const data = buildArticleJsonLd({
      title: "T",
      description: "D",
      path: "/guides/x",
      region: "us",
      datePublished: "2026-11-27",
      dateModified: "2026-11-27",
    })
    expect(data.author["@type"]).toBe("Organization")
    expect(data.publisher["@type"]).toBe("Organization")
    expect(JSON.stringify(data)).not.toMatch(/aggregateRating|review|"Person"/)
  })
})

describe("toJsonLd", () => {
  it("escapes the less-than sign so text cannot close the script tag", () => {
    expect(toJsonLd({ text: "</script><b>" })).not.toContain("</script>")
  })
})

describe("buildStoreJsonLd", () => {
  const base = { name: "Acme", description: "Acme store", path: "/store/acme", region: "us" }

  it("lists offers with the store page as url, never an affiliate link", () => {
    const data = buildStoreJsonLd({ ...base, offers: [{ title: "10% off", expiresAt: "2027-01-31" }] })
    const offer = data.hasOfferCatalog?.itemListElement[0]
    expect(offer?.url).toMatch(/\/us\/store\/acme$/)
    expect(offer?.validThrough).toBe("2027-01-31T00:00:00.000Z")
  })

  it("leaves out validThrough for a missing or invalid date and the catalog when there are no offers", () => {
    const withBadDate = buildStoreJsonLd({ ...base, offers: [{ title: "Deal", expiresAt: "soon" }] })
    expect(withBadDate.hasOfferCatalog?.itemListElement[0]).not.toHaveProperty("validThrough")
    expect(buildStoreJsonLd({ ...base, offers: [] })).not.toHaveProperty("hasOfferCatalog")
  })

  it("turns a relative logo path into an absolute url", () => {
    const data = buildStoreJsonLd({ ...base, logoUrl: "/logos/acme.svg", offers: [] })
    expect(data.logo).toMatch(/^https?:\/\/.+\/logos\/acme\.svg$/)
  })
})
