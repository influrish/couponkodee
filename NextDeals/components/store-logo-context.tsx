"use client"

import { createContext, useContext } from "react"
import { useCountry } from "@/components/country-context"
import { findStoreLogo, type StoreLogoEntry } from "@/lib/store-logo-lookup"

const StoreLogoContext = createContext<StoreLogoEntry[]>([])

export function StoreLogoProvider({ stores, children }: { stores: StoreLogoEntry[]; children: React.ReactNode }) {
  return <StoreLogoContext.Provider value={stores}>{children}</StoreLogoContext.Provider>
}

/** The logo managed in admin for this merchant, so cards and popups match the store pages. */
export function useStoreLogo(merchant: string): string | null {
  const stores = useContext(StoreLogoContext)
  const { country } = useCountry()
  return findStoreLogo(stores, merchant, country.code)
}
