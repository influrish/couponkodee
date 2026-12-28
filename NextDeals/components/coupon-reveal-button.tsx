"use client"

import { Check } from "lucide-react"
import { TicketButton } from "@/components/ticket-button"
import { useRevealedCode } from "@/components/use-revealed-code"

interface CouponRevealButtonProps {
  code: string
  merchant: string
  /** True after the code was copied: the cover slides away and the full code shows. */
  revealed: boolean
  onReveal: (event: React.MouseEvent<HTMLElement>) => void
}

/** "Show code" ticket button: the end of the code peeks out from under the cut until it is copied. */
export function CouponRevealButton({ code, merchant, revealed, onReveal }: CouponRevealButtonProps) {
  const display = useRevealedCode(code, revealed).code

  return (
    <TicketButton
      label="Show code"
      ariaLabel={`Show code for ${merchant}, copy it and open the store`}
      revealed={revealed}
      tailHidden
      onClick={onReveal}
      tail={
        <>
          {revealed && <Check aria-hidden="true" className="h-4 w-4 text-emerald-600 !bg-transparent" />}
          {display}
        </>
      }
    />
  )
}
