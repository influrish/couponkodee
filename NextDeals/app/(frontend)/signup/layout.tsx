import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAccountsVisibility } from "@/lib/cms-settings"

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Join Free | CouponKodee",
  description: "Create a free CouponKodee account to save with verified coupons, deals and cashback.",
  robots: { index: false },
}

export default async function SignupLayout({ children }: { children: React.ReactNode }) {
  if (!(await getAccountsVisibility())) notFound()
  return children
}
