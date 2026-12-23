import { describe, expect, it } from "vitest"
import { resolveSiteOrigin } from "@/lib/site-url"

describe("resolveSiteOrigin", () => {
  it("uses the configured origin and strips trailing slashes", () => {
    expect(resolveSiteOrigin("https://example.com//", "production")).toBe("https://example.com")
  })

  it("falls back to the production origin when nothing is configured", () => {
    expect(resolveSiteOrigin(undefined, "production")).toBe("https://couponkodee.com")
    expect(resolveSiteOrigin("   ", "production")).toBe("https://couponkodee.com")
  })

  it("ignores a localhost value in a production build so canonicals never point at localhost", () => {
    expect(resolveSiteOrigin("http://localhost:3000", "production")).toBe("https://couponkodee.com")
    expect(resolveSiteOrigin("http://127.0.0.1:3100/", "production")).toBe("https://couponkodee.com")
  })

  it("keeps a localhost value during development", () => {
    expect(resolveSiteOrigin("http://localhost:3100", "development")).toBe("http://localhost:3100")
  })

  it("does not mistake a real domain that starts with localhost for a local origin", () => {
    expect(resolveSiteOrigin("https://localhost-deals.com", "production")).toBe("https://localhost-deals.com")
  })
})
