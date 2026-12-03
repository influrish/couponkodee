import type { MouseEvent, ReactNode } from "react"

interface TicketButtonProps {
  label: string
  /** Content under the cut, for example the end of a coupon code or an arrow. */
  tail: ReactNode
  ariaLabel: string
  /** Slides the cover away so the whole tail shows (used once a code is copied). */
  revealed?: boolean
  /** Hides the tail from screen readers until it is revealed (a coupon code, for example). */
  tailHidden?: boolean
  /** Renders a link when set, a button otherwise. */
  href?: string
  onClick?: (event: MouseEvent<HTMLElement>) => void
}

const SHELL_CLASS =
  "group/ticket relative block h-12 w-full overflow-hidden rounded-xl border-2 border-dashed border-violet-300 bg-violet-50 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"

/**
 * Violet button with a slanted cover. About 20% of the width stays open under
 * the cut; on hover the cover slides back a little, and when `revealed` it
 * slides away completely. Shared by coupon cards and deal cards.
 */
export function TicketButton({ label, tail, ariaLabel, revealed = false, tailHidden = false, href, onClick }: TicketButtonProps) {
  const content = (
    <>
      <span
        aria-hidden={tailHidden && !revealed ? true : undefined}
        className={`absolute inset-y-0 flex items-center font-mono text-base font-bold tracking-wider text-violet-900 ${
          revealed ? "inset-x-0 justify-center gap-2" : "right-0 w-[45%] justify-end pr-3"
        }`}
      >
        <span className="flex shrink-0 items-center gap-2 whitespace-nowrap">{tail}</span>
      </span>

      {/* The drop shadow sits on the wrapper because a clip-path would cut it off */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 block transition-all duration-300 ease-out drop-shadow-[3px_0_3px_rgba(76,29,149,0.35)] motion-reduce:transition-none ${
          revealed ? "w-0 opacity-0" : "w-[80%] group-hover/ticket:w-[76%]"
        }`}
      >
        <span className="flex h-full w-full items-center justify-center bg-violet-700 pr-5 text-sm font-semibold text-white [clip-path:polygon(0_0,100%_0,calc(100%_-_1.75rem)_100%,0_100%)]">
          {label}
        </span>
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer sponsored" aria-label={ariaLabel} onClick={onClick} className={SHELL_CLASS}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" aria-label={ariaLabel} onClick={onClick} className={SHELL_CLASS}>
      {content}
    </button>
  )
}
