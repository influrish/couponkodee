import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAccountsVisibility } from "@/lib/cms-settings"

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Sign In | CouponKodee",
  description: "Sign in to CouponKodee to track your savings and cashback.",
  robots: { index: false },
}

export default async function LoginLayout({ children }: { children: React.ReactNode }) {
  if (!(await getAccountsVisibility())) notFound()
  return children
}
