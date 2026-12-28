import { type NextRequest, NextResponse } from "next/server"

import { openCode } from "@/lib/code-seal"
import { checkRateLimit, getClientIp } from "@/lib/rate-limit"

export const dynamic = "force-dynamic"

const LIMIT = 30
const WINDOW_MS = 60_000
const MAX_INPUT_LENGTH = 512

function reply(status: number, message: string, data: { code: string } | null = null, headers: HeadersInit = {}) {
  return NextResponse.json(
    { success: status === 200, message, data },
    { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", ...headers } },
  )
}

/** Returns one coupon code after a shopper clicks for it. */
export async function POST(req: NextRequest) {
  if (req.headers.get("sec-fetch-site") === "cross-site") return reply(403, "Not allowed")

  const limit = checkRateLimit(`reveal:${getClientIp(req)}`, LIMIT, WINDOW_MS)
  if (!limit.allowed) {
    return reply(429, "Too many requests. Please try again shortly.", null, { "Retry-After": String(limit.retryAfterSeconds) })
  }

  const body: unknown = await req.json().catch(() => null)
  const sealed = (body as { code?: unknown } | null)?.code
  if (typeof sealed !== "string" || sealed.length > MAX_INPUT_LENGTH) return reply(400, "Invalid request")

  const code = openCode(sealed)
  return code ? reply(200, "OK", { code }) : reply(404, "Code not found")
}
