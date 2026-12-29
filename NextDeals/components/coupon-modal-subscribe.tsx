"use client"

import { BrandMark } from "@/components/brand-logo"
import Link from "@/components/localized-link"
import { useNewsletterSignup } from "@/components/use-newsletter-signup"

/** Email sign-up band at the foot of the coupon popup. */
export function CouponModalSubscribe() {
  const { email, setEmail, isSubscribed, isLoading, error, handleSubmit } = useNewsletterSignup()

  return (
    <div className="bg-violet-800 px-6 py-4 text-center text-white">
      <p className="flex items-center justify-center gap-2 text-sm font-bold">
        <span className="rounded-md bg-white p-1">
          <BrandMark className="h-4" />
        </span>
        Get the latest deal alerts from CouponKodee
      </p>

      {isSubscribed ? (
        <p role="status" className="mt-2 text-sm">You&apos;re subscribed. Watch your inbox for fresh deals.</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-3 flex overflow-hidden rounded-lg bg-white">
          <input
            type="email"
            required
            autoComplete="email"
            aria-label="Email address"
            placeholder="your@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-10 min-w-0 flex-1 px-3 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-violet-400"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="h-10 shrink-0 bg-amber-400 px-4 text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-60"
          >
            Subscribe
          </button>
        </form>
      )}

      {error && <p role="alert" className="mt-2 text-xs font-semibold text-amber-200">{error}</p>}

      <p className="mt-2 text-[11px] leading-relaxed text-violet-100">
        By subscribing you agree to our <Link href="/terms" className="underline">terms of use</Link> and{" "}
        <Link href="/privacy" className="underline">privacy policy</Link>. You can unsubscribe at any time.
      </p>
    </div>
  )
}
