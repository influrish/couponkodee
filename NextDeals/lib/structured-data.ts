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

/** Inline organization so each page is understood on its own, not only the homepage graph. */
const ORGANIZATION_REFERENCE = {
  "@type": "Organization",
  name: BRAND.name,
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/brand-mark.svg`,
}

export interface BreadcrumbEntry {
  label: string
  href: string
}

/** BreadcrumbList for a trail of region-relative links ("/stores"), with absolute regional URLs. */
export function buildBreadcrumbJsonLd(items: BreadcrumbEntry[], region: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE_ORIGIN}/${region}${item.href === "/" ? "" : item.href}`,
    })),
  }
}

/** FAQPage markup. Only use it next to the same questions rendered visibly on the page. */
export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }
}

/** ItemList of pages (stores, categories) already shown on a listing, in display order. */
export function buildItemListJsonLd(name: string, entries: { name: string; href: string }[], region: string, limit = 30) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: entries.slice(0, limit).map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_ORIGIN}/${region}${entry.href}`,
      name: entry.name,
    })),
  }
}

/** Article markup for a guide. The organization is both author and publisher; no personal bylines are invented. */
export function buildArticleJsonLd(input: {
  title: string
  description: string
  path: string
  region: string
  datePublished: string
  dateModified: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    inLanguage: "en",
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    mainEntityOfPage: `${SITE_ORIGIN}/${input.region}${input.path}`,
    author: ORGANIZATION_REFERENCE,
    publisher: ORGANIZATION_REFERENCE,
  }
}
