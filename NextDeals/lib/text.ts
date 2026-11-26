/**
 * Copy for search results and social previews, kept in one place so titles and
 * descriptions can be reviewed together. Titles stay within ~60 characters and
 * descriptions within ~155, so Google shows them without truncation.
 */

/** Wording for each region: "in the US" for phrases, "US" for adjectives. */
export const REGION_WORDING: Record<string, { in: string; adjective: string }> = {
  IN: { in: "in India", adjective: "India" },
  US: { in: "in the US", adjective: "US" },
  UK: { in: "in the UK", adjective: "UK" },
  AE: { in: "in the UAE", adjective: "UAE" },
  CA: { in: "in Canada", adjective: "Canada" },
  AU: { in: "in Australia", adjective: "Australia" },
  SG: { in: "in Singapore", adjective: "Singapore" },
  DE: { in: "in Germany & EU", adjective: "Germany & EU" },
  GLOBAL: { in: "worldwide", adjective: "global" },
}

export interface MetaContext {
  /** "in India", or "worldwide" for the global region */
  where: string
  /** "India" or "global" */
  adjective: string
  /** "MakeMyTrip, JioMart and Tata CLiQ", empty for the global region */
  stores: string
  isGlobal: boolean
  cashback: boolean
}

export type PageKey =
  | "home"
  | "stores"
  | "coupons"
  | "deals"
  | "cashback"
  | "categories"
  | "faqs"
  | "help"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "affiliateDisclosure"

interface PageCopy {
  title: (c: MetaContext) => string
  description: (c: MetaContext) => string
}

const BRAND = "CouponKodee"
const offerKinds = (c: MetaContext) => (c.cashback ? "coupon codes, deals and cashback" : "coupon codes and deals")
const examples = (c: MetaContext) => (c.stores ? ` from ${c.stores} and more` : " from top online stores")

export const PAGE_COPY: Record<PageKey, PageCopy> = {
  home: {
    title: (c) => `${c.cashback ? "Coupons, Deals & Cashback" : "Coupons & Deals"} ${c.where} | ${BRAND}`,
    description: (c) =>
      `Verified ${offerKinds(c)}${examples(c)}. Updated daily ${c.where}: copy a code and save today.`,
  },
  stores: {
    title: (c) => `All Stores & Brands ${c.where} | ${BRAND}`,
    description: (c) =>
      `Browse ${c.isGlobal ? "online stores from every region" : `${c.adjective} online stores`} with verified coupons and deals${c.stores ? `, including ${c.stores}` : ""}. Find your favourite brand and save.`,
  },
  coupons: {
    title: (c) => `Coupon Codes & Promo Codes ${c.where} | ${BRAND}`,
    description: (c) =>
      `Tested coupon codes and promo codes for ${c.isGlobal ? "stores around the world" : `${c.adjective} stores`}${c.stores ? ` like ${c.stores}` : ""}. Updated daily; copy a code and save at checkout.`,
  },
  deals: {
    title: (c) => `Best Deals & Discounts ${c.where} | ${BRAND}`,
    description: (c) =>
      `Today's best deals, sales and price drops from ${c.isGlobal ? "stores around the world" : `${c.adjective} stores`}${c.stores ? ` such as ${c.stores}` : ""}. Compare offers and save before they expire.`,
  },
  cashback: {
    title: (c) => `Best Cashback Offers ${c.where} | ${BRAND}`,
    description: (c) =>
      `Compare cashback rates${c.stores ? ` on ${c.stores}` : ""} and more ${c.isGlobal ? "stores worldwide" : `${c.adjective} stores`}. Shop through ${BRAND} to earn cashback on qualifying orders.`,
  },
  categories: {
    title: (c) => `Shopping Categories ${c.where} | ${BRAND}`,
    description: (c) =>
      `Browse coupons and deals by category ${c.where}: fashion, electronics, food, travel, beauty and more. Find verified offers fast.`,
  },
  faqs: {
    title: () => `FAQs: Coupons, Promo Codes & Cashback | ${BRAND}`,
    description: () =>
      `Answers to common questions about ${BRAND}: how coupon codes work, why a code may fail, how deals are verified and how we earn.`,
  },
  help: {
    title: () => `Help Center | ${BRAND}`,
    description: () =>
      `Guides on finding coupons, applying promo codes at checkout and fixing codes that do not work, from the ${BRAND} team.`,
  },
  about: {
    title: () => `About ${BRAND} | Verified Coupons & Deals`,
    description: () =>
      `${BRAND} helps shoppers save with verified coupon codes, deals and cashback from online stores in eight regions. Learn how we work.`,
  },
  contact: {
    title: () => `Contact Us | ${BRAND}`,
    description: () => `Questions, merchant partnerships or a coupon that does not work? Get in touch with the ${BRAND} team.`,
  },
  privacy: {
    title: () => `Privacy Policy | ${BRAND}`,
    description: () => `How ${BRAND} collects, uses and protects your information, and the choices you have over your data.`,
  },
  terms: {
    title: () => `Terms of Service | ${BRAND}`,
    description: () => `The terms that apply when you use ${BRAND}, including how offers, coupon codes and cashback are provided.`,
  },
  affiliateDisclosure: {
    title: () => `Affiliate Disclosure | ${BRAND}`,
    description: () =>
      `${BRAND} may earn a commission when you shop through our links, at no extra cost to you. Read how this works.`,
  },
}
