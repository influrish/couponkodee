import Link from "@/components/localized-link"
import { parseInline } from "@/lib/guides"

/** Renders guide text, turning [label](/path) into region-aware internal links. */
export function GuideText({ value }: { value: string }) {
  return (
    <>
      {parseInline(value).map((part, index) =>
        part.type === "link" ? (
          <Link key={index} href={part.href} className="font-medium text-purple-700 underline underline-offset-2 hover:text-purple-800">
            {part.text}
          </Link>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  )
}
