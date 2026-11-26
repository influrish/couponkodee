import { toJsonLd } from "@/lib/structured-data"

/** Renders one JSON-LD block. "<" is escaped so page text can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />
}
