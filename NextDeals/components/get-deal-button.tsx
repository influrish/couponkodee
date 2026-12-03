import { ArrowRight } from "lucide-react"

interface GetDealButtonProps {
  href: string
  merchant: string
}

/** Plain solid button that opens a deal in a new tab. Deals have no code to reveal, so there is no cover. */
export function GetDealButton({ href, merchant }: GetDealButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      aria-label={`Get deal at ${merchant}`}
      className="group/deal flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 text-sm font-semibold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
    >
      Get deal
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform group-hover/deal:translate-x-0.5 motion-reduce:transition-none !bg-transparent"
      />
    </a>
  )
}
