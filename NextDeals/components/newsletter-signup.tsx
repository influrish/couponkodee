"use client"

import { useState, type FormEvent } from "react"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { useCashbackVisibility } from "@/components/cashback-context"

interface NewsletterSignupProps {
  heading?: string
  subtitle?: string
  buttonText?: string
}

export function NewsletterSignup({
  heading = "Get the Best Deals in Your Inbox",
  subtitle = "Subscribe and never miss a verified coupon or fresh deal.",
  buttonText = "Subscribe",
}: NewsletterSignupProps = {}) {
  const isCashbackEnabled = useCashbackVisibility()
  const displaySubtitle = isCashbackEnabled
    ? subtitle
    : subtitle.replace(/,\s*fresh deal or cashback offer/gi, " or fresh deal").replace(/or cashback offer/gi, "")

  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName: "" }),
      })
      const data = await response.json()

      if (response.ok) {
        setIsSubscribed(true)
        setEmail("")
      } else {
        setError(data.error || "Something went wrong")
      }
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section aria-labelledby="newsletter-heading" className="mt-12 pb-2">
      <div className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2 lg:items-center lg:gap-10">
        <div>
          <h2 id="newsletter-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            {heading}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{displaySubtitle}</p>
        </div>

        {isSubscribed ? (
          <p role="status" className="flex items-center gap-2 text-md font-medium text-emerald-700">
            <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 !bg-transparent" />
            You&apos;re subscribed. Watch your inbox for fresh deals.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="h-11 min-w-0 sm:flex-1 rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-violet-600 focus:outline-none focus:ring-4 focus:ring-violet-100"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="h-11 shrink-0 rounded-lg bg-violet-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:opacity-60"
              >
                {isLoading ? "Subscribing..." : buttonText}
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-700">
                <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0 !bg-transparent" />
                {error}
              </p>
            )}
            <p className="mt-2 text-xs text-slate-500">No spam. Unsubscribe anytime.</p>
          </form>
        )}
      </div>
    </section>
  )
}
