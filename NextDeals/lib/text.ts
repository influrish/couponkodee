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

/** Brands named on a country's home page link preview (WhatsApp, iMessage, LinkedIn...). */
export const SHARE_BRANDS: Record<string, string[]> = {
  IN: ["MakeMyTrip", "JioMart", "Tata CLiQ"],
  US: ["Amazon", "Walmart", "Target"],
  UK: ["Amazon", "ASOS", "Currys"],
  AE: ["Amazon", "Noon", "Namshi"],
  CA: ["Amazon", "Walmart", "Best Buy"],
  AU: ["Amazon", "Woolworths", "JB Hi-Fi"],
  SG: ["Shopee", "Lazada", "Amazon"],
  DE: ["Amazon", "Zalando", "MediaMarkt"],
  GLOBAL: ["Amazon", "Nike", "AliExpress", "eBay", "Booking.com"],
}

export const SHARE_COPY = {
  title: (where: string) => `${BRAND} | Coupons & Deals ${where}`,
  description: (brands: string[]) => `Verified codes and deals from ${brands.join(", ")} and more.`,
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
  /** Country code such as "IN", or "GLOBAL" */
  countryCode: string
  /** Country name, or "all supported regions" for the global region */
  countryName: string
  /** "INR (₹)" for a country, empty for the global region */
  currency: string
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

/* ------------------------------------------------------------------ */
/* On-page copy: intros, explainer sections and FAQs                    */
/* No statistics, ratings or user counts: only facts the site can back.  */
/* ------------------------------------------------------------------ */

export const SUPPORTED_REGIONS_TEXT = "India, the US, the UK, the UAE, Canada, Australia, Singapore, and Germany and the EU"

export interface FaqItem {
  question: string
  answer: string
}

export interface CopyPoint {
  title: string
  text: string
}

export interface CopySection {
  heading: string
  paragraphs: string[]
  points?: CopyPoint[]
}

export type CopyPageKey = "home" | "stores" | "coupons" | "deals" | "categories" | "cashback"

const heading = (c: MetaContext) => (c.isGlobal ? "Worldwide" : c.where)
const regionNote = (c: MetaContext) =>
  c.isGlobal
    ? `Pick your country in the header to see offers for your region. We currently cover ${SUPPORTED_REGIONS_TEXT}.`
    : `Offers on this page are chosen for shoppers ${c.where}, and prices are shown in ${c.currency}. Use the country menu in the header to switch region.`
const storeExamples = (c: MetaContext) => (c.stores ? `, such as ${c.stores}` : "")

/** Page headings (h1) and lead paragraphs. */
export const PAGE_INTRO = {
  stores: {
    h1: (c: MetaContext) => `Online Stores with Coupons & Deals ${heading(c)}`,
    lead: (c: MetaContext, count: number) =>
      `Browse ${count} online ${count === 1 ? "store" : "stores"} with ${c.cashback ? "coupon codes, deals and cashback" : "coupon codes and deals"}${storeExamples(c)}. Open a store to see every live offer in one place.`,
  },
  coupons: {
    h1: (c: MetaContext) => `Verified Coupon Codes & Promo Codes ${heading(c)}`,
    lead: (c: MetaContext) =>
      `A coupon code is a short code that reduces the price of an online order when you enter it at checkout. Browse codes for ${c.isGlobal ? "stores around the world" : `${c.adjective} stores`}${storeExamples(c)}, copy one with a click and read the terms before you pay.`,
  },
  deals: {
    h1: (c: MetaContext) => `Best Deals & Price Drops ${heading(c)}`,
    lead: (c: MetaContext) =>
      `A deal is a price reduction you get without typing a code. See current sales and price drops from ${c.isGlobal ? "stores around the world" : `${c.adjective} stores`}${storeExamples(c)}, then click through to claim the price at the store.`,
  },
  cashback: {
    h1: (c: MetaContext) => `Cashback Offers & Rates ${heading(c)}`,
    lead: () =>
      "Shop through CouponKodee and earn cashback on qualifying orders. Rates, eligible items and payout terms are set by each store and shown with every offer.",
  },
  categories: {
    h1: (c: MetaContext) => `Shopping Categories ${heading(c)}`,
    lead: (c: MetaContext) =>
      `Find coupons and deals by what you want to buy, from fashion and electronics to food, travel and beauty. Each category lists the stores and offers available ${c.where}.`,
  },
} as const

/** Explainer blocks shown below each listing. */
export const SEO_SECTIONS: Record<CopyPageKey, (c: MetaContext) => CopySection> = {
  home: (c) => ({
    heading: `Coupons, deals and cashback ${c.where}`,
    paragraphs: [
      `CouponKodee is a coupon and deals website that lists coupon codes, price drops and ${c.cashback ? "cashback offers" : "store offers"} from online retailers. ${regionNote(c)}`,
      `Every offer links to the store through a tracked link. If you buy, the store may pay CouponKodee a commission at no extra cost to you, which is how the site is funded. Read the affiliate disclosure for the full details.`,
    ],
    points: [
      { title: "Find an offer", text: "Search for a store or browse by category, then open an offer to see its terms." },
      { title: "Copy a code or open the deal", text: "Codes are copied with one click. Deals open the store at the reduced price." },
      { title: "Check at checkout", text: "Confirm the discount applied before you pay. Stores can change or end offers at any time." },
    ],
  }),
  stores: (c) => ({
    heading: "How to choose a store",
    paragraphs: [
      `Each store page collects its coupon codes, deals${c.cashback ? " and cashback rates" : ""} in one place, with the terms shown next to every offer. ${regionNote(c)}`,
      "Some brands have a separate listing for each country, for example Amazon, because prices, delivery and offers differ by region. Choose the listing that matches where you shop.",
    ],
    points: [
      { title: "Open a store", text: "See every live code and deal for that store, newest and best first." },
      { title: "Check the terms", text: "Minimum spend, eligible items and expiry dates are shown with each offer." },
      { title: "No live offers?", text: "A store can have no offers for a while. Check again later or browse similar stores." },
    ],
  }),
  coupons: (c) => ({
    heading: "How coupon codes work on CouponKodee",
    paragraphs: [
      `A coupon code is a short combination of letters and numbers that a store accepts to reduce an order total. Each offer lists its discount, the conditions we show for it, and a button that copies the code and opens the store in a new tab. ${regionNote(c)}`,
    ],
    points: [
      { title: "Copy and shop", text: "Click Copy Code and Shop. The code is copied and the store opens with our tracked link." },
      { title: "Paste at checkout", text: "Enter the code in the promo or coupon box before you pay, then check that the total changed." },
      { title: "Read the terms", text: "Minimum spend, eligible items and expiry dates vary. A rejected code usually fails one of these." },
    ],
  }),
  deals: (c) => ({
    heading: "How deals differ from coupon codes",
    paragraphs: [
      `Deals are price reductions applied by the store itself, so you do not need to enter a code. Click Get Deal to open the store at the offer page, and check that the price matches before you pay. ${regionNote(c)}`,
      "Deals can end early or sell out. If a price has changed, the offer has probably expired, and a similar deal may be listed under the same store.",
    ],
    points: [
      { title: "Click Get Deal", text: "The store opens in a new tab with our tracked link." },
      { title: "Compare the price", text: "Check the price at checkout against the price shown here." },
      { title: "Combine with a code", text: "Some stores let you add a coupon code on top of a deal. Check the store's terms." },
    ],
  }),
  categories: (c) => ({
    heading: "Browse by category",
    paragraphs: [
      `Categories group stores by what they sell, so you can compare coupons and deals for a purchase before choosing where to buy. ${regionNote(c)}`,
    ],
    points: [
      { title: "Pick a category", text: "See the stores and offers listed for it." },
      { title: "Compare stores", text: "Open two or three stores in the same category and compare terms." },
    ],
  }),
  cashback: (c) => ({
    heading: "Cashback terms to know",
    paragraphs: [
      `Cashback is money returned to you after a purchase made through a tracked link. Rates, eligible items and payout timing are set by each store and change over time. ${regionNote(c)}`,
      "Cashback is usually not paid on returned or cancelled orders, and some stores pause it when you use a coupon code from another source. Always read the terms shown with the offer.",
    ],
    points: [
      { title: "Click through first", text: "Start from the CouponKodee link before you add items to your cart." },
      { title: "Allow time to track", text: "Tracking can take a while to appear. The offer terms state the expected timing." },
      { title: "Keep your order details", text: "Save the order confirmation in case you need to raise a missing cashback claim." },
    ],
  }),
}

const faqFreeToUse: FaqItem = {
  question: "Is CouponKodee free to use?",
  answer: "Yes. Browsing offers, copying codes and opening deals costs you nothing.",
}

const faqHowWeEarn: FaqItem = {
  question: "How does CouponKodee make money?",
  answer:
    "Many links on the site are affiliate links. If you buy from a store after clicking one, the store may pay us a commission. It does not change the price you pay. See the affiliate disclosure for details.",
}

const faqVerified: FaqItem = {
  question: "What does the Verified label mean?",
  answer:
    "Verified marks an offer that our team has flagged as checked. A store can change or end an offer at any time, so always confirm the discount at checkout.",
}

const faqCountries: FaqItem = {
  question: "Which countries does CouponKodee cover?",
  answer: `We currently list offers for ${SUPPORTED_REGIONS_TEXT}. Use the country menu in the header to switch region.`,
}

const faqCodeFails: FaqItem = {
  question: "Why is my promo code not working?",
  answer:
    "The usual reasons are an expired code, a minimum order value you have not reached, items the code excludes, a first-order-only rule, or a code meant for a different country. Check the terms shown with the offer, remove other codes, and try again.",
}

const faqCashbackWithCoupon: FaqItem = {
  question: "Can I use a coupon code and earn cashback on the same order?",
  answer:
    "Only where the store allows it. Some stores stop tracking cashback when you apply a coupon code from another source. The terms shown with each cashback offer say what applies.",
}

/** Visible FAQs per page. Cashback questions appear only while cashback is switched on. */
export const PAGE_FAQS: Record<"home" | "stores" | "coupons" | "deals", (c: MetaContext) => FaqItem[]> = {
  coupons: (c) => [
    {
      question: "How do I use a coupon code from CouponKodee?",
      answer:
        "Click Copy Code and Shop on an offer. The code is copied to your clipboard and the store opens in a new tab. Paste the code into the promo box at checkout, then check that the total dropped before you pay.",
    },
    faqCodeFails,
    faqVerified,
    faqFreeToUse,
    faqHowWeEarn,
    ...(c.cashback ? [faqCashbackWithCoupon] : [faqCountries]),
  ],
  deals: (c) => [
    {
      question: "What is the difference between a deal and a coupon code?",
      answer:
        "A deal is a price reduction the store applies itself, so no code is needed. A coupon code is typed in at checkout to take money off. Some stores allow both on one order.",
    },
    {
      question: "How long does a deal last?",
      answer: "That depends on the store. Deals can end early or sell out, so check the price at checkout before you pay.",
    },
    faqVerified,
    faqFreeToUse,
    faqHowWeEarn,
    ...(c.cashback ? [faqCashbackWithCoupon] : [faqCountries]),
  ],
  stores: (c) => [
    {
      question: "How do I find a store's coupons and deals?",
      answer: "Search by name or filter by category on this page, then open the store to see every live offer in one place.",
    },
    {
      question: "Why does a store show no live offers?",
      answer: "Stores run offers in cycles. When none are live, the store page stays available, and you can check back later or browse similar stores.",
    },
    {
      question: "Why does the same brand appear more than once?",
      answer: "Some brands have a separate listing for each country, for example Amazon, because offers, prices and delivery differ by region.",
    },
    faqFreeToUse,
    faqHowWeEarn,
    faqCountries,
  ],
  home: (c) => [
    faqFreeToUse,
    faqHowWeEarn,
    faqVerified,
    faqCodeFails,
    faqCountries,
    ...(c.cashback ? [faqCashbackWithCoupon] : []),
  ],
}

export const GUIDES_INDEX_COPY = {
  title: "Coupon and Deal Guides | CouponKodee",
  description: "Plain-language guides to coupon codes, deals and cashback: how codes work, why they fail, how to compare offers and shop safely.",
  h1: "Coupon and Deal Guides",
  lead: "Short, practical guides to using coupon codes, deals and cashback, from fixing a code that will not work to comparing offers before you buy.",
}

/** Region-neutral category blurbs for the categories page. */
export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  fashion: "Clothing, footwear, accessories and designer apparel from online fashion stores.",
  electronics: "Phones, laptops, headphones and home appliances from electronics retailers.",
  food: "Meal delivery, restaurant ordering and food offers.",
  travel: "Flights, hotels and holiday packages from travel booking sites.",
  beauty: "Cosmetics, skincare, fragrances and wellness products.",
  home: "Furniture, decor, kitchen appliances and home improvement.",
  grocery: "Daily essentials, fresh produce and grocery delivery offers.",
}

/** Cashback page copy. Business rules (payout methods, minimums, timings) are deliberately not stated here: the terms shown with each offer apply. */
export const CASHBACK_PAGE = {
  pill: "Cashback on qualifying orders",
  badges: ["Free to use", "Rates shown per offer", "Terms shown with every offer"],
  stepsKicker: "How it works",
  stepsTitle: "How CouponKodee cashback works",
  stepsLead: "Four steps from clicking a store to receiving your cashback.",
  steps: [
    { title: "Pick a store", text: "Browse the stores that currently offer cashback in your region." },
    { title: "Activate cashback", text: "Click Activate to open the store with your tracked session." },
    { title: "Shop as usual", text: "Complete your order. The offer terms explain coupon rules and tracking time." },
    { title: "Receive your cashback", text: "After the store confirms the order, cashback is added to your balance under the stated terms." },
  ],
  faqTitle: "Cashback questions",
}

export const CASHBACK_FAQS: FaqItem[] = [
  {
    question: "How does CouponKodee cashback work?",
    answer:
      "When you click through to a store and buy, the store may pay us a commission. Where cashback is offered, part of it is returned to you. The rate and conditions are shown with each offer.",
  },
  faqFreeToUse,
  faqCashbackWithCoupon,
  {
    question: "How long does cashback take to appear?",
    answer:
      "Tracking time depends on the store, and the offer terms state what to expect. A purchase usually stays pending until the store's return period ends, because returned or cancelled orders do not earn cashback.",
  },
  {
    question: "How do I receive my cashback?",
    answer:
      "Payout methods and any minimum balance are described in the terms for your region. Read them before you rely on a payout, and contact us if anything is unclear.",
  },
]
