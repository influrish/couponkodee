import { SITE_ORIGIN } from "@/lib/site-url"

/** Brand facts used in Organization/WebSite JSON-LD. Only add facts that are true and public. */
const BRAND = {
  name: "CouponKodee",
  description:
    "CouponKodee lists verified coupon codes, deals and cashback offers from online stores in India, the US, the UK, the UAE, Canada, Australia, Singapore and Germany.",
}

/** Organization + WebSite graph for the homepage of a region. */
export function buildSiteGraph(region: string) {
  const home = `${SITE_ORIGIN}/${region}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: BRAND.name,
        url: SITE_ORIGIN,
        logo: `${SITE_ORIGIN}/brand-mark.svg`,
        description: BRAND.description,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: home,
        name: BRAND.name,
        inLanguage: "en",
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${home}/stores?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  }
}

/** Serialises JSON-LD safely for a script tag ("<" is escaped so content can never close it). */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
