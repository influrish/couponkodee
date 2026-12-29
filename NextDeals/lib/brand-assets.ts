/** Single source for the brand artwork used by the site, admin panel and metadata. */
export const BRAND_ASSETS = {
  mark: { src: "/brand/mark.png", width: 256, height: 199 },
  wordmark: { src: "/brand/wordmark.png", width: 951, height: 144 },
  /** White and lilac lettering for dark backgrounds */
  wordmarkLight: { src: "/brand/wordmark-light.png", width: 951, height: 144 },
  icon: "/brand/icon-192.png",
  appleIcon: "/brand/apple-icon.png",
  favicon: "/favicon.ico",
} as const
