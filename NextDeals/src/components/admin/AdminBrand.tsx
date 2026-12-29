/**
 * CouponKodee branding for the Payload admin panel (login screen logo and nav icon).
 * The admin has its own React tree, so it can't reuse the Link-based storefront logo.
 */
import { BRAND_ASSETS } from '../../../lib/brand-assets'

function Image({ src, height, className }: { src: string; height: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={className} style={{ height, width: 'auto' }} />
}

export function AdminIcon() {
  return <Image src={BRAND_ASSETS.mark.src} height={22} />
}

export function AdminLogo() {
  return (
    <span role="img" aria-label="CouponKodee" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <Image src={BRAND_ASSETS.mark.src} height={40} />
      {/* custom.scss shows the wordmark that suits the active admin theme */}
      <Image src={BRAND_ASSETS.wordmark.src} height={32} className="ck-wordmark--on-light" />
      <Image src={BRAND_ASSETS.wordmarkLight.src} height={32} className="ck-wordmark--on-dark" />
    </span>
  )
}
