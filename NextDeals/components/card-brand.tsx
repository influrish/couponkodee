"use client"

import { useState } from "react"

interface CardBrandProps {
  name: string
  logo?: string | null
  /** "stacked" centres the logo (mobile cards); "header" aligns it left (desktop cards). */
  variant: "stacked" | "header"
}

const STYLES = {
  stacked: {
    box: "flex h-[52px] w-full items-center justify-center",
    image: "h-[52px] w-auto max-w-[125px] object-contain select-none",
    name: "truncate text-center text-base font-extrabold tracking-tight text-slate-900",
  },
  header: {
    box: "flex h-11 min-w-0 flex-1 items-center",
    image: "h-11 w-auto max-w-[125px] object-contain object-left select-none",
    name: "truncate text-base font-bold tracking-tight text-slate-900",
  },
}

/** Shows the brand logo, falling back to the brand name when there is no usable logo. */
export function CardBrand({ name, logo, variant }: CardBrandProps) {
  const [failedLogo, setFailedLogo] = useState<string | null>(null)
  const styles = STYLES[variant]

  return (
    <div className={styles.box}>
      {logo && logo !== failedLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img loading="lazy" decoding="async" src={logo} alt={name} className={styles.image} onError={() => setFailedLogo(logo)} />
      ) : (
        <span className={styles.name}>{name}</span>
      )}
    </div>
  )
}
