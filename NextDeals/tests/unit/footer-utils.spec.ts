import { describe, expect, it } from "vitest"
import { filterFooterColumns, isProfileUrl, withoutCashbackCopy } from "@/lib/footer-utils"

describe("isProfileUrl", () => {
  it("rejects a bare platform homepage used as a CMS placeholder", () => {
    expect(isProfileUrl("https://facebook.com")).toBe(false)
    expect(isProfileUrl("https://facebook.com/")).toBe(false)
  })

  it("accepts a real profile url", () => {
    expect(isProfileUrl("https://instagram.com/couponkodee")).toBe(true)
  })

  it("rejects empty, malformed and non-http values", () => {
    expect(isProfileUrl(undefined)).toBe(false)
    expect(isProfileUrl("not a url")).toBe(false)
    expect(isProfileUrl("javascript:alert(1)")).toBe(false)
  })
})

describe("filterFooterColumns", () => {
  const columns = [
    { title: "Money", links: [{ label: "How Cashback Works", url: "/cashback" }] },
    { title: "Explore", links: [{ label: "Stores", url: "/stores" }, { label: "Refer", url: "/cashback" }] },
  ]

  it("keeps every link when cashback is enabled", () => {
    expect(filterFooterColumns(columns, true)).toEqual(columns)
  })

  it("removes cashback links and drops columns that end up empty", () => {
    const result = filterFooterColumns(columns, false)
    expect(result).toHaveLength(1)
    expect(result[0].links.map((link) => link.label)).toEqual(["Stores"])
  })
})

describe("withoutCashbackCopy", () => {
  it("returns the text unchanged when cashback is enabled", () => {
    expect(withoutCashbackCopy("Verified coupons and cashback", true)).toBe("Verified coupons and cashback")
  })

  it("removes cashback wording when cashback is disabled", () => {
    const result = withoutCashbackCopy("Save with coupons, and real bank-transferable cashback.", false)
    expect(result.toLowerCase()).not.toContain("cashback")
  })

  it("keeps the default disclosure sentence readable without repeating words", () => {
    const result = withoutCashbackCopy("a free online coupons, deals, and cashback portal.", false)
    expect(result).toBe("a free online coupons and deals portal.")
  })
})
