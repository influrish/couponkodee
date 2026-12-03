/**
 * Guides: original explainers about coupons, deals and cashback. They are
 * region-neutral and contain no statistics, so nothing here can go stale or
 * be wrong for a particular country. Inline links use [text](/path) and are
 * checked against GUIDE_LINK_TARGETS in tests.
 */

export const GUIDES_PUBLISHED = "2026-11-27"
export const GUIDES_MODIFIED = "2026-11-27"

export interface GuideSection {
  heading: string
  paragraphs: string[]
  items?: string[]
}

export interface Guide {
  slug: string
  /** Short title; the page appends the brand name */
  title: string
  /** 70 to 160 characters, used as the meta description and in listings */
  description: string
  /** Definition-style first paragraph that answers the title directly */
  summary: string
  sections: GuideSection[]
  /** Slugs of related guides shown at the end */
  related: string[]
}

/** Paths guides may link to. Cashback is left out because that page is only live while cashback is switched on. */
export const GUIDE_LINK_TARGETS = [
  "/coupons",
  "/deals",
  "/stores",
  "/categories",
  "/faqs",
  "/contact",
  "/affiliate-disclosure",
  "/guides",
  "/category/fashion",
  "/category/electronics",
  "/category/food",
  "/category/travel",
  "/category/beauty",
  "/category/home",
  "/category/grocery",
] as const

const BASE_GUIDES: Guide[] = [
  {
    slug: "how-coupon-codes-work",
    title: "How Coupon Codes Work",
    description:
      "A coupon code is a short code that takes money off an online order. Learn how codes work, where to enter them and how to avoid common mistakes.",
    summary:
      "A coupon code, also called a promo code or voucher code, is a short combination of letters and numbers that an online store accepts to reduce the total of an order. You enter it in a box at checkout, the store checks it against its own rules, and the discount appears in your order summary if the code is valid.",
    sections: [
      {
        heading: "What a coupon code actually does",
        paragraphs: [
          "Every code is created by the store, not by the website that lists it. The store decides what the code is worth, who can use it and when it stops working. A code might take a percentage off, remove a fixed amount, add free delivery or unlock a gift.",
          "Websites such as CouponKodee collect these codes in one place so you do not have to search each store separately. We list the discount and the conditions we can see, then link you to the store so you can apply the code yourself.",
        ],
      },
      {
        heading: "Where to enter a code",
        paragraphs: [
          "Most stores show a box labelled promo code, coupon code, discount code or gift card at the cart or the final payment step. Some stores hide it behind a link such as Have a code. Enter it before you pay, because a discount usually cannot be added after the order is placed.",
          "Codes are often not case sensitive, but copying and pasting avoids typing errors. On [our coupon pages](/coupons), the Copy Code and Shop button copies the code and opens the store in a new tab so you can paste it straight away.",
        ],
      },
      {
        heading: "The rules that come with a code",
        paragraphs: ["Almost every code has conditions. These are the ones that cause most rejected codes:"],
        items: [
          "A minimum order value, such as a discount that applies only above a certain basket total.",
          "Eligible items only, for example a code that excludes sale items, electronics or certain brands.",
          "First order or new customer only, which the store checks against your account or email.",
          "An expiry date or a limited number of uses, after which the code stops working for everyone.",
          "A single code per order, so a second code replaces the first instead of adding to it.",
        ],
      },
      {
        heading: "Codes versus deals",
        paragraphs: [
          "A coupon code needs you to type or paste it. A deal is a price cut the store applies automatically, so there is nothing to enter. You can browse both: [coupon codes](/coupons) for code-based savings and [deals](/deals) for automatic price drops. Some stores let you add a code on top of a deal, and some do not.",
        ],
      },
      {
        heading: "A simple routine for using codes",
        paragraphs: ["A short routine saves time and avoids disappointment:"],
        items: [
          "Add your items to the cart first, so you can see the full total.",
          "Open a code, read its conditions, and check that your cart meets them.",
          "Paste the code at checkout and confirm the total changed before you pay.",
          "If the code fails, read [why a promo code is not working](/guides/promo-code-not-working) before trying another.",
        ],
      },
    ],
    related: ["promo-code-not-working", "how-we-check-offers", "compare-deals-before-you-buy"],
  },
  {
    slug: "promo-code-not-working",
    title: "Why a Promo Code Is Not Working",
    description:
      "A promo code usually fails because of expiry, a minimum spend, excluded items or account rules. Use this checklist to find the cause and fix it.",
    summary:
      "A promo code that is rejected at checkout almost always fails one of the store's own rules: the code has expired, your basket does not meet the conditions, an item is excluded, or the code is not meant for your account or country. Working through a short checklist usually finds the cause in a minute or two.",
    sections: [
      {
        heading: "Start with the message the store shows",
        paragraphs: [
          "Stores often tell you why a code failed, with messages such as code expired, minimum spend not met or not valid for these items. Read the exact wording before you do anything else, because it points straight at the fix.",
          "If the message is generic, such as invalid code, move on to the checks below one at a time.",
        ],
      },
      {
        heading: "The checklist",
        paragraphs: ["Go through these in order. Most failed codes are caught by the first four."],
        items: [
          "Check for typos or extra spaces. Paste the code instead of typing it, and remove any space at the end.",
          "Check the expiry date. Offers end, sometimes earlier than the date shown, and stores can stop a code without notice.",
          "Check the minimum spend. Your cart total, after other discounts, may be below the threshold.",
          "Check excluded items. Sale items, gift cards, delivery fees and some brands are often left out.",
          "Check account rules. Some codes work only for first orders, new customers or a specific app.",
          "Check the country. A code meant for one region will usually be refused on another region's store.",
          "Remove other codes. Many stores accept one code per order, and a stacked code can cancel the first.",
        ],
      },
      {
        heading: "Things that look like a broken code but are not",
        paragraphs: [
          "Sometimes the code works but the discount is smaller than you expected. A percentage may apply only to part of the basket, or the price shown already included a sale reduction. Compare the order summary with and without the code to see the real effect.",
          "A code can also work on the website but not in the store's app, or the other way around. If a code is meant for the app, the offer terms usually say so.",
        ],
      },
      {
        heading: "When to try a different offer",
        paragraphs: [
          "If the code is expired or does not fit your basket, look for another offer from the same store. Open the store page from our [stores directory](/stores) to see every live code and deal together, or browse [current deals](/deals) that need no code at all.",
          "If a code that was shown as working is rejected for no clear reason, contact us through the [contact page](/contact) with the store name and the code so it can be reviewed.",
        ],
      },
      {
        heading: "How to avoid the problem next time",
        paragraphs: [
          "Build your cart first, then pick a code that matches it, rather than choosing a code and hoping the cart fits. Read the conditions shown with the offer, and keep in mind that no website can guarantee a code will work for every shopper, because the store makes the final decision. Our guide on [how coupon codes work](/guides/how-coupon-codes-work) explains the rules in more detail.",
        ],
      },
    ],
    related: ["how-coupon-codes-work", "how-we-check-offers", "stack-coupons-and-cashback"],
  },
  {
    slug: "stack-coupons-and-cashback",
    title: "Can You Stack Coupons and Cashback?",
    description:
      "Learn when you can combine coupon codes, sales and cashback on one order, when stores block it, and how to check the rules before you pay.",
    summary:
      "Stacking means using more than one saving on the same order, such as a sale price, a coupon code and cashback together. Whether it works depends entirely on the store: some allow all three, some allow only one coupon, and some cancel cashback when you use a code from another source.",
    sections: [
      {
        heading: "The three kinds of saving",
        paragraphs: [
          "A sale price is set by the store and applies automatically. A coupon code is entered at checkout and takes money off the total. Cashback is paid back to you after the purchase, usually through a tracked link, and the store or the cashback provider sets the rules.",
          "Because each one works at a different moment, they can sometimes be combined. The order of events matters: the sale price comes first, the code is applied at checkout, and cashback is tracked afterwards.",
        ],
      },
      {
        heading: "What stores usually allow",
        paragraphs: ["Policies differ, but these patterns are common:"],
        items: [
          "One coupon code per order. A second code replaces the first rather than adding to it.",
          "Codes that exclude sale items, so the code and the sale cannot apply to the same product.",
          "Cashback that is reduced or cancelled if you use a code that did not come through the cashback provider.",
          "Cashback calculated on the amount you pay after discounts, not on the original price.",
        ],
      },
      {
        heading: "How to combine savings safely",
        paragraphs: [
          "Start from the link on the website before you add anything to your cart, because a tracked visit is what lets the store attribute the purchase. Then add items, apply one code, and check the order summary before paying.",
          "If you use cashback, read the terms shown with the offer. They explain which orders qualify and how long tracking can take. Cashback offers are available only while that feature is switched on for your region, so you may not see them on every page.",
        ],
      },
      {
        heading: "Mistakes that lose savings",
        paragraphs: ["A few habits cause most lost cashback and rejected codes:"],
        items: [
          "Opening the store in another tab or from a price comparison site after clicking our link, which can break tracking.",
          "Using a browser extension that applies its own codes during checkout.",
          "Leaving the cart for a long time, then returning through a saved link instead of the tracked one.",
          "Returning part of an order, which can reduce or cancel cashback on that part.",
        ],
      },
      {
        heading: "A quick decision guide",
        paragraphs: [
          "If a code gives a clear discount at checkout, take it and check whether the store still tracks cashback. If the store cancels cashback when a code is used, compare the two: a larger instant discount often beats a smaller later payment, but only you can judge which suits the order. For help comparing, see [how to compare deals before you buy](/guides/compare-deals-before-you-buy), or browse [coupon codes](/coupons) and [deals](/deals).",
        ],
      },
    ],
    related: ["how-coupon-codes-work", "compare-deals-before-you-buy", "how-coupon-sites-make-money"],
  },
  {
    slug: "how-coupon-sites-make-money",
    title: "How Coupon Sites Make Money",
    description:
      "Coupon and cashback sites usually earn affiliate commission when you buy through their links. Here is how it works and what it means for you.",
    summary:
      "Most coupon websites earn money through affiliate marketing: when you click a link to a store and then buy, the store pays the website a commission. The price you pay does not change. CouponKodee works this way, which is why we publish an affiliate disclosure.",
    sections: [
      {
        heading: "What affiliate marketing means",
        paragraphs: [
          "Stores want more customers, so many of them pay commission to websites that send buyers their way. The store gives the website a special link that identifies the referral. If you click it and complete a purchase within the store's tracking window, the store credits the website.",
          "The commission comes out of the store's marketing budget. You do not pay extra, and the price you see at checkout is the same as it would be without the link.",
        ],
      },
      {
        heading: "What this means for the offers you see",
        paragraphs: [
          "Because a website can earn only from stores it has a relationship with, the offers it lists may favour those stores. That is a real limitation of any coupon site, including ours, so it is worth knowing about. You can always compare a price with the store's own site or with other retailers.",
          "The details of how we handle links are in our [affiliate disclosure](/affiliate-disclosure). Reading it takes a minute and explains what we earn and what we do not.",
        ],
      },
      {
        heading: "How cashback fits in",
        paragraphs: [
          "Cashback services share part of the commission with the shopper. Instead of keeping all of it, the provider pays some back after the purchase. The rate, eligible orders and payout timing are set by the store and the provider, and the terms are shown with each offer.",
          "Cashback is not available everywhere or at all times. When it is switched off, the site shows coupon codes and deals only.",
        ],
      },
      {
        heading: "Questions worth asking about any coupon site",
        paragraphs: ["Before you trust any coupon or cashback website, check these points:"],
        items: [
          "Does it explain how it earns money in plain language?",
          "Does it show the conditions of an offer, not only the headline discount?",
          "Does it tell you when an offer may have ended, instead of promising every code works?",
          "Does it avoid asking for payment details or passwords to show you a code?",
        ],
      },
      {
        heading: "What you do not need to do",
        paragraphs: [
          "You never need to pay to use a coupon site, and you should not enter card details on a coupon page. Codes and deals on CouponKodee are free to browse and copy. If you want to see every offer for a specific retailer, start from the [stores directory](/stores) or the [coupon codes](/coupons) page.",
        ],
      },
    ],
    related: ["how-we-check-offers", "stack-coupons-and-cashback", "check-online-store-is-legit"],
  },
  {
    slug: "how-we-check-offers",
    title: "What the Verified Label Means",
    description:
      "The Verified label marks offers our team has flagged as checked. Learn what it covers, what it cannot promise and how to confirm a discount yourself.",
    summary:
      "On CouponKodee, an offer marked Verified is one our team has flagged as checked. It is a signal that the details were reviewed, not a guarantee, because a store can change or end an offer at any time without telling anyone.",
    sections: [
      {
        heading: "What Verified covers",
        paragraphs: [
          "The label tells you that the offer was reviewed when it was published or last updated, and that the listed discount and conditions matched what the store showed at that point. It is meant to help you prioritise offers that are more likely to be current.",
          "It does not say that the code works for every shopper, every basket or every country, because those rules sit inside the store's own systems.",
        ],
      },
      {
        heading: "What Verified cannot promise",
        paragraphs: ["Even a reviewed offer can stop working. Common reasons include:"],
        items: [
          "The store ended the offer early or reached its limit on uses.",
          "The code applies only to certain items, accounts or order values.",
          "The offer is meant for a different country or for the store's app only.",
          "The store changed its prices or terms after the review.",
        ],
      },
      {
        heading: "How you can check an offer yourself",
        paragraphs: [
          "The fastest check is to apply the code to your real basket and look at the order summary before paying. If the total drops by the amount you expected, the offer works for you. If not, read the conditions shown with the offer, then try the steps in our guide to [codes that do not work](/guides/promo-code-not-working).",
          "For deals, compare the price on the store page with the price shown here. If they differ, the deal has probably ended or changed.",
        ],
      },
      {
        heading: "Why we show conditions, not just discounts",
        paragraphs: [
          "A headline such as 30 percent off is only useful if you know what it applies to. We show the discount together with the conditions we can see, such as minimum spend or eligible items, so you can decide before you click. Where a condition is unclear, the store's own terms are the final word.",
        ],
      },
      {
        heading: "Telling us about a problem",
        paragraphs: [
          "If an offer marked Verified does not work, please tell us through the [contact page](/contact) with the store name, the code and what happened at checkout. Reports help us review offers and remove ones that no longer apply. You can also read the [frequently asked questions](/faqs) for quick answers about codes and deals.",
        ],
      },
    ],
    related: ["promo-code-not-working", "how-coupon-codes-work", "how-coupon-sites-make-money"],
  },
  {
    slug: "best-time-to-find-deals",
    title: "When to Find the Best Online Deals",
    description:
      "Big sale seasons, clearance cycles and festival events bring the best online discounts. Learn how to time purchases and plan around sales in your region.",
    summary:
      "The best online discounts tend to cluster around a few predictable moments: major shopping events, the end of a season, and the clearance of older stock. The exact dates differ by country and change every year, so the useful skill is knowing the pattern and checking each store's announcements.",
    sections: [
      {
        heading: "Big shopping events",
        paragraphs: [
          "Most regions have one or more shopping events where many stores discount at once. Some are tied to festivals or national holidays, some to the end of the year, and some are created by the retailers themselves. Because dates and names change, check the store's own announcements rather than relying on last year's calendar.",
          "Events are also when conditions get strict. Codes may be limited to certain items, and popular products can sell out early, so decide what you want before the event starts.",
        ],
      },
      {
        heading: "Seasonal and clearance sales",
        paragraphs: [
          "Fashion and home stores usually clear stock at the end of a season, which is when older styles are cheapest. Electronics are often discounted when a new model arrives and the previous one needs to move. Travel prices follow demand, so flexible dates can matter more than any code.",
          "Browse by interest on our [categories page](/categories), or go straight to [fashion](/category/fashion), [electronics](/category/electronics) or [travel](/category/travel) to see current offers.",
        ],
      },
      {
        heading: "How to plan a purchase",
        paragraphs: ["A little planning usually beats chasing every sale:"],
        items: [
          "Decide whether the item is urgent. If not, you can wait for a likely sale.",
          "Note the current price, so you can recognise a real discount later.",
          "Check the store's sale announcements and newsletter for upcoming events.",
          "Compare two or three stores before you buy, using the [stores directory](/stores).",
        ],
      },
      {
        heading: "Spotting a fake discount",
        paragraphs: [
          "A crossed-out price is not always a real previous price. Some stores raise a price shortly before a sale so the discount looks bigger. If you have noted the usual price, you can judge the real saving. A discount is only worth taking if the final price is lower than you would reasonably pay anyway.",
        ],
      },
      {
        heading: "Use the tools that save effort",
        paragraphs: [
          "Browse [current deals](/deals) for automatic price drops and [coupon codes](/coupons) for code-based savings. Because stores change offers constantly, treat anything you find as time-limited and check the price at checkout before you pay.",
        ],
      },
    ],
    related: ["compare-deals-before-you-buy", "stack-coupons-and-cashback", "how-coupon-codes-work"],
  },
  {
    slug: "check-online-store-is-legit",
    title: "How to Check an Online Store Is Legit",
    description:
      "Check a website address, contact details, payment options and policies before you buy. A short checklist to avoid fake stores and too-good-to-be-true deals.",
    summary:
      "A legitimate online store is one that sells real goods, shows who runs it, lets you pay through protected methods and explains its returns policy clearly. A few quick checks before you pay can protect you from fake shops, especially when a deal looks too good to be true.",
    sections: [
      {
        heading: "Look at the address and the page",
        paragraphs: [
          "Check the website address carefully. Fake shops often copy a well-known name with a small change, such as an extra word or a different ending. Make sure the page uses a secure connection, shown by https and a padlock in the browser, although this alone does not prove a store is honest.",
          "Be cautious of pages with poor spelling, stolen-looking images or prices far below every other retailer.",
        ],
      },
      {
        heading: "Find real contact and policy information",
        paragraphs: ["Reputable stores make it easy to find who they are. Look for:"],
        items: [
          "A physical business address and a working contact method, not only a contact form.",
          "Clear shipping information, including costs and delivery times.",
          "A returns and refunds policy written in plain language.",
          "Terms and a privacy policy that name the company operating the site.",
        ],
      },
      {
        heading: "Choose protected payment methods",
        paragraphs: [
          "Paying by a method that offers buyer protection, such as a credit card or a recognised payment service, gives you a way to dispute a charge if goods never arrive. Be wary of stores that ask only for bank transfers, gift cards or payment through a messaging app.",
        ],
      },
      {
        heading: "Check outside the store's own pages",
        paragraphs: [
          "Search for the store name together with words like reviews or scam, and read what independent sources say. A brand-new site with no history and a huge discount deserves extra caution. Well-known retailers listed in our [stores directory](/stores) are established businesses, but you should still confirm the final page you pay on is the real store.",
        ],
      },
      {
        heading: "Protect yourself when a code or deal looks odd",
        paragraphs: [
          "Never enter card details to reveal a coupon code, and never share passwords. A coupon website should not need either. If you land on a store through a link and the address does not match the store you expected, close the tab. To understand how links and commission work, read [how coupon sites make money](/guides/how-coupon-sites-make-money) and our [affiliate disclosure](/affiliate-disclosure).",
        ],
      },
    ],
    related: ["how-coupon-sites-make-money", "how-we-check-offers", "compare-deals-before-you-buy"],
  },
  {
    slug: "compare-deals-before-you-buy",
    title: "How to Compare Deals Before You Buy",
    description:
      "Compare the final price, delivery, return terms and conditions, not just the headline discount. A practical method to pick the best online offer.",
    summary:
      "Comparing deals means looking at the total you will actually pay and the terms attached, not just the biggest percentage on the page. A smaller discount from a store with free delivery and easy returns can cost less overall than a larger discount that adds fees.",
    sections: [
      {
        heading: "Compare the final price",
        paragraphs: [
          "Put the same item in the cart at two or three stores and compare the total at the last step before payment. That total should include delivery, taxes where they apply, and any fees. A low item price with expensive delivery is not a bargain.",
          "Apply any code or deal before you compare, so you are looking at what you would really pay.",
        ],
      },
      {
        heading: "Compare the terms, not just the number",
        paragraphs: ["Two offers with the same price can differ a lot in how risky they are:"],
        items: [
          "Returns: how long you have, who pays for return shipping, and how refunds are made.",
          "Delivery: the stated time, tracking, and what happens if the parcel is late.",
          "Warranty or guarantee on the product, especially for electronics.",
          "Conditions on the discount, such as a minimum spend that makes you buy more than you need.",
        ],
      },
      {
        heading: "Percent off versus amount off",
        paragraphs: [
          "A percentage looks large on cheap items and small on expensive ones, while a fixed amount does the opposite. Work out the actual saving in your own currency before deciding. A 10 percent code on a large basket can beat a fixed amount on a small one, and the reverse is also true.",
        ],
      },
      {
        heading: "Do not buy more just to hit a threshold",
        paragraphs: [
          "Minimum spend rules push you to add items. Check whether the extra item is something you would have bought anyway. If not, the discount may cost you more than it saves. Browse [coupon codes](/coupons) and [deals](/deals) with your real basket in mind, not the other way round.",
        ],
      },
      {
        heading: "A short comparison routine",
        paragraphs: ["When you are ready to buy, this takes only a few minutes:"],
        items: [
          "List two or three stores that sell the item, using the [stores directory](/stores).",
          "Check each store's live offers and read the conditions.",
          "Add the item to the cart and apply the best matching code or deal.",
          "Compare the final totals including delivery, then check return terms before paying.",
        ],
      },
    ],
    related: ["best-time-to-find-deals", "stack-coupons-and-cashback", "check-online-store-is-legit"],
  },
]

/**
 * Deeper sections inserted before each guide's closing section. Kept apart from
 * the base guides so each guide still reads as intro, detail, then wrap-up.
 */
const EXTRA_SECTIONS: Record<string, GuideSection[]> = {
  "how-coupon-codes-work": [
    {
      heading: "Types of coupon codes you will see",
      paragraphs: [
        "Not every code works the same way. A percentage code reduces the order by a share of the total, which suits larger baskets. A fixed-amount code takes off a set sum, which can be worth more on a small order. Free-delivery codes remove the shipping charge, and some stores run buy-one-get-one or free-gift codes that add an item to the cart.",
        "Some codes are public, listed on websites like ours. Others are private: sent to your email after you join a newsletter, shown in a store app, or tied to your account as a loyalty reward. Private codes usually work only for the person they were sent to, and they are often the ones that fail when shared.",
      ],
    },
    {
      heading: "Why stores issue codes at all",
      paragraphs: [
        "Stores use codes to bring in first-time customers, clear stock, reward loyalty and measure which marketing works. A code printed in one campaign lets the store see how many orders came from it. That is also why codes expire and why a store may cap how many times each one can be used.",
        "Understanding this helps you set expectations. A code is a marketing tool with limits, not a permanent price. If a code does not apply to your basket, another offer from the same store may fit better, and the store page in our [directory](/stores) shows what is live.",
      ],
    },
  ],
  "promo-code-not-working": [
    {
      heading: "A worked example",
      paragraphs: [
        "Imagine a code that gives a percentage off orders above a minimum value, excluding sale items. Your cart has two products: one at full price and one already on sale. The full-price item alone is below the minimum, so the code is refused, even though the cart total looks high enough. Removing the sale item changes nothing, because the remaining item is still under the threshold. Adding a second full-price item makes the code valid.",
        "The point is that the store evaluates the eligible part of your basket, not the visible total. When a code fails and the total looks fine, check which items count toward the condition.",
      ],
    },
    {
      heading: "Browser and app issues",
      paragraphs: [
        "Occasionally the code is fine and the page is the problem. An old cart, a blocked script or an extension can stop the code box from working. Try refreshing the checkout, signing in, or switching between the website and the app. If you use a browser extension that applies codes automatically, turn it off for the checkout and enter your code yourself.",
        "If you switched devices after copying a code, paste it again rather than relying on an old clipboard. Small steps like these resolve more problems than people expect before you need to look for another offer.",
      ],
    },
  ],
  "stack-coupons-and-cashback": [
    {
      heading: "Reading the terms before you rely on a saving",
      paragraphs: [
        "Every cashback and coupon offer comes with conditions, and the quickest way to avoid surprises is to read them first. Look for whether the saving applies to the whole order or only certain products, whether it excludes delivery or taxes, and how long the store says tracking takes.",
        "Some stores also state that cashback is not paid on orders that are cancelled, returned in full, or paid for partly with gift cards. If a condition is unclear, the store's own help pages are the final word.",
      ],
    },
    {
      heading: "An example of weighing two options",
      paragraphs: [
        "Suppose you can either use a code that reduces the price at checkout, or skip the code and keep cashback that arrives later. The code gives you the saving immediately and removes the risk that tracking fails. The cashback may be larger on paper, but it depends on tracking, timing and the order not being returned.",
        "There is no universal winner. If the amounts are close, many shoppers prefer the instant discount for its certainty. If cashback is clearly bigger and the store has a good tracking record, waiting can pay off. What matters is that you compare the two before paying, not after.",
      ],
    },
  ],
  "how-coupon-sites-make-money": [
    {
      heading: "Why disclosure matters",
      paragraphs: [
        "A website that earns commission has an interest in you clicking its links. Responsible sites say so clearly, so readers can weigh the information themselves. In many countries advertising rules also require affiliate relationships to be disclosed.",
        "A good test of a coupon site is whether the disclosure is easy to find and written in plain words, not buried in dense legal text. Ours is on a dedicated page, and the footer of every page links to it.",
      ],
    },
    {
      heading: "What commission does not change",
      paragraphs: [
        "Commission does not change the price you pay and does not give the website any access to your payment details. You complete the purchase on the store's own checkout, with the store's own payment system and policies.",
        "It also does not mean a store pays to have its code shown as working. Whether a code works is up to the store. If you find an offer that fails, tell us on the [contact page](/contact), because accurate listings are in everyone's interest, including yours.",
      ],
    },
  ],
  "how-we-check-offers": [
    {
      heading: "Offers that carry no label",
      paragraphs: [
        "Not every offer on the site carries the Verified label. An offer without it may be newly added, may come from a source we have not reviewed yet, or may be a general store link rather than a specific code. These are not necessarily worse, but they deserve a little more care before you rely on them.",
        "For those offers, apply the same simple check: add your items, use the code or deal, and confirm the total before you pay.",
      ],
    },
    {
      heading: "Why an expired offer can still appear",
      paragraphs: [
        "Stores do not always announce when an offer ends, and many end early when a stock or usage limit is reached. Because of that, an offer can be live when it was last reviewed and finished a little later, before anyone has updated the listing.",
        "This is true of every coupon website, and it is why we show conditions and encourage you to confirm the discount at checkout. If you spot something that has ended, a note through the [contact page](/contact) helps us remove it faster.",
      ],
    },
  ],
  "best-time-to-find-deals": [
    {
      heading: "Regional differences",
      paragraphs: [
        "Shopping calendars are not the same everywhere. Some regions have large sale events linked to local festivals, others have well-known end-of-year events, and some stores run their own seasonal sales that suit their customers. A traveller or a shopper in a different country may see very different discounts in the same month.",
        "Use the country menu on the site to see offers for your region, and treat dates from other countries as a guide to the pattern, not as a timetable that applies to you.",
      ],
    },
    {
      heading: "Waiting versus buying now",
      paragraphs: [
        "Waiting for a sale can save money, but it carries risks: the item may sell out, a price may not drop at all, and your need may pass. A useful rule is to buy now if you need the item soon and the price is fair, and wait only if the purchase is flexible.",
        "For routine essentials, savings usually come from steady habits, such as using a code at each order and comparing two stores, rather than from timing one big sale. Combine both approaches: note a fair price, look for codes, and buy when the price meets your target.",
      ],
    },
  ],
  "check-online-store-is-legit": [
    {
      heading: "Warning signs to take seriously",
      paragraphs: [
        "Some patterns appear again and again on fake shops. Prices far below every other seller, countdown timers that restart, no way to contact a real person, pressure to pay quickly, and payment requests outside the normal checkout are all reasons to stop.",
        "A shop that copies a famous brand's design but sits on an unfamiliar address is another strong signal. When in doubt, go to the retailer's own address by typing it yourself, rather than following a link from an advert or message.",
      ],
    },
    {
      heading: "If something goes wrong",
      paragraphs: [
        "If you paid and the goods never arrived, contact the seller first, then your bank or payment provider quickly, because disputes have time limits. Keep screenshots of the order page, confirmation emails and any messages.",
        "You can also report suspicious stores to your country's consumer protection or cybercrime authority. Reporting protects other shoppers, and early reports often matter most.",
      ],
    },
  ],
  "compare-deals-before-you-buy": [
    {
      heading: "Factors people forget",
      paragraphs: [
        "Several costs hide outside the headline price. Import duties and taxes can be added at the border for items shipped from another country. Currency conversion charges may apply if you pay in a different currency. Some stores charge a restocking fee for returns, and some require you to pay for return postage.",
        "Check these before you decide. A slightly higher price from a local store with simple returns can be a better purchase than a cheaper one from abroad with extra charges.",
      ],
    },
    {
      heading: "When the cheapest option is not the best",
      paragraphs: [
        "For products you will use for years, such as electronics or furniture, the support behind the sale matters. A longer warranty, easier repairs and a store that answers questions can be worth a modest premium.",
        "For consumables or items you can easily replace, price matters more. Match the effort you put into comparing to the size and risk of the purchase, and use our [category pages](/categories) to find stores that sell what you need.",
      ],
    },
  ],
}

/** One further section for the shorter guides, so each reaches a useful depth. */
const MORE_SECTIONS: Record<string, GuideSection[]> = {
  "how-coupon-sites-make-money": [
    {
      heading: "How to use a coupon site wisely",
      paragraphs: [
        "Treat a coupon site as a starting point, not a verdict. Use it to find codes and deals quickly, then confirm the final price at the store. If an offer is large, compare it with the same item elsewhere, because the biggest percentage is not always the lowest price.",
        "Keep your own limits too. A discount is only a saving if you were going to buy the item anyway, so decide what you need first and let the offers serve that plan, not the other way round.",
      ],
    },
  ],
  "how-we-check-offers": [
    {
      heading: "What good offer information looks like",
      paragraphs: [
        "Useful offer information is specific: the store name, what the discount applies to, any minimum spend, and an indication of when it ends. Vague claims such as best price ever tell you nothing you can act on.",
        "When you read an offer on CouponKodee, look for those details first. If something important is missing, assume the store's own terms apply and read them before you pay.",
      ],
    },
  ],
  "best-time-to-find-deals": [
    {
      heading: "Building a simple price watch",
      paragraphs: [
        "If you want a specific item, write down its price at two or three stores and check again every week or two. Within a month you will know the usual range and can spot a real drop immediately.",
        "Pair that habit with a newsletter from the store you prefer, since many stores announce sales to subscribers first. Unsubscribe afterwards if the emails stop being useful.",
      ],
    },
  ],
  "check-online-store-is-legit": [
    {
      heading: "Checks that take less than five minutes",
      paragraphs: [
        "You do not need technical skill to avoid most fake shops. Spend a few minutes reading the address, finding the returns policy, searching the store's name with the word reviews, and choosing a payment method that offers protection.",
        "If any one of these checks fails, walk away. There will almost always be another store selling the same product, and our [stores directory](/stores) is a good place to start.",
        "Trust your instincts as well. If a deal feels rushed, secretive or oddly generous, slow down, and remember that a genuine offer will still be there after you have spent a few minutes checking.",
      ],
    },
  ],
  "compare-deals-before-you-buy": [
    {
      heading: "Keeping a record helps",
      paragraphs: [
        "When you compare several offers, note each total, the delivery time and the return terms in one place, even a short list on your phone. Looking at them side by side makes the best choice clearer than trying to hold the details in your head.",
        "Once you buy, keep the order confirmation and the terms that applied. If the discount is disputed later, you will have what you need.",
      ],
    },
  ],
}

export const GUIDES: Guide[] = BASE_GUIDES.map((guide) => {
  const extras = [...(EXTRA_SECTIONS[guide.slug] ?? []), ...(MORE_SECTIONS[guide.slug] ?? [])]
  if (extras.length === 0) return guide
  const closing = guide.sections[guide.sections.length - 1]
  return { ...guide, sections: [...guide.sections.slice(0, -1), ...extras, closing] }
})

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug)
}

export function getRelatedGuides(guide: Guide): Guide[] {
  return guide.related.map((slug) => getGuide(slug)).filter((g): g is Guide => Boolean(g))
}

/** Splits "text [label](/path) more" into plain and link parts for rendering. */
export type InlinePart = { type: "text"; text: string } | { type: "link"; text: string; href: string }

export function parseInline(value: string): InlinePart[] {
  const parts: InlinePart[] = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  for (const match of value.matchAll(pattern)) {
    const start = match.index ?? 0
    if (start > last) parts.push({ type: "text", text: value.slice(last, start) })
    parts.push({ type: "link", text: match[1], href: match[2] })
    last = start + match[0].length
  }
  if (last < value.length) parts.push({ type: "text", text: value.slice(last) })
  return parts
}

/** Every internal link path used by a guide, for integrity checks. */
export function collectGuideLinks(guide: Guide): string[] {
  const texts = [guide.summary, ...guide.sections.flatMap((s) => [...s.paragraphs, ...(s.items ?? [])])]
  return texts.flatMap((t) => parseInline(t).flatMap((p) => (p.type === "link" ? [p.href] : [])))
}

export function countGuideWords(guide: Guide): number {
  const texts = [guide.summary, ...guide.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.items ?? [])])]
  return texts.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(/\s+/).filter(Boolean).length
}
