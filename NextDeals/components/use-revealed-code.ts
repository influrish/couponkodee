"use client"

import { useEffect, useState } from "react"

import { maskedCode, revealCode } from "@/lib/sealed-code"

/** The masked code until `active`, then the full code once the server returns it. */
export function useRevealedCode(code: string, active: boolean) {
  const [result, setResult] = useState<{ for: string; code?: string } | null>(null)

  useEffect(() => {
    if (!active || !code) return
    let stale = false
    revealCode(code).then(
      (plain) => !stale && setResult({ for: code, code: plain }),
      () => !stale && setResult({ for: code }),
    )
    return () => {
      stale = true
    }
  }, [code, active])

  const current = active && result?.for === code ? result : null
  return {
    code: current?.code ?? maskedCode(code),
    isReady: Boolean(current?.code),
    hasFailed: Boolean(current && !current.code),
  }
}
