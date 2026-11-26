import type { MetadataRoute } from "next"
import { SITE_ORIGIN } from "@/lib/site-url"

/**
 * Crawl rules for all bots. Private, transactional and CMS paths stay out of
 * search; the sitemap lists every public regional URL. AI-use preferences are
 * set separately as Cloudflare content signals, which are prepended to this file.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/out"] }],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  }
}
