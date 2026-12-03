import type { FooterData } from "@/lib/cms-types"

type FooterColumn = FooterData["columns"][number]

const CASHBACK_PATTERN = /cashback/i

/**
 * A social link is only worth showing when it points at a real profile.
 * Bare platform homepages (https://facebook.com) are CMS placeholders and
 * would send visitors to a generic site, so they are dropped.
 */
export function isProfileUrl(value?: string): value is string {
  if (!value) return false
  try {
    const url = new URL(value)
    if (url.protocol !== "https:" && url.protocol !== "http:") return false
    return url.pathname.replace(/\//g, "").length > 0
  } catch {
    return false
  }
}

/** Removes cashback links from footer columns and drops columns left empty. */
export function filterFooterColumns(columns: FooterColumn[], isCashbackEnabled: boolean): FooterColumn[] {
  if (isCashbackEnabled) return columns
  return columns
    .map((column) => ({
      ...column,
      links: column.links.filter((link) => link.url !== "/cashback" && !CASHBACK_PATTERN.test(link.label)),
    }))
    .filter((column) => column.links.length > 0)
}

/** Rewrites cashback wording for regions or sites where cashback is switched off. */
export function withoutCashbackCopy(text: string, isCashbackEnabled: boolean): string {
  if (isCashbackEnabled) return text
  return text
    .replace(/,\s*and real bank-transferable cashback/gi, "")
    .replace(/and real bank-transferable cashback/gi, "")
    .replace(/coupons,\s*deals,\s*and cashback portal/gi, "coupons and deals portal")
    .replace(/,\s*and cashback portal/gi, " portal")
    .replace(/We pass a major portion of this commission directly back to our users as Cashback\./gi, "")
    .replace(/&?\s*Cashback/g, "& Deals")
    .replace(/cashback/gi, "discounts")
    .replace(/\s{2,}/g, " ")
    .trim()
}
