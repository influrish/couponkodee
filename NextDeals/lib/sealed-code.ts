/**
 * Browser-safe helpers for "sealed" coupon codes. The server replaces each code
 * with `sealed:<last characters>:<encrypted code>`; the full code is fetched
 * from /reveal only after a shopper clicks.
 */
export const SEALED_PREFIX = "sealed:"

const requests = new Map<string, Promise<string>>()

export const isSealed = (code: string) => code.startsWith(SEALED_PREFIX)

/** What may be shown before a click. Unsealed codes are returned unchanged. */
export function maskedCode(code: string): string {
  if (!isSealed(code)) return code
  return `••••${code.slice(SEALED_PREFIX.length, code.lastIndexOf(":"))}`
}

async function requestCode(sealed: string): Promise<string> {
  const response = await fetch("/reveal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: sealed }),
  })
  if (!response.ok) throw new Error(`Could not reveal the code (${response.status})`)
  const { data } = (await response.json()) as { data: { code: string } }
  return data.code
}

export function revealCode(code: string): Promise<string> {
  if (!isSealed(code)) return Promise.resolve(code)

  let pending = requests.get(code)
  if (!pending) {
    pending = requestCode(code)
    requests.set(code, pending)
    // Forget failures so the next click can try again
    pending.catch(() => requests.delete(code))
  }
  return pending
}

/**
 * Copies the full code. Must be called directly from the click, before a new tab
 * takes focus, so the clipboard write is still allowed once the code arrives.
 */
export function copyCode(code: string): void {
  if (!navigator.clipboard) return
  const text = revealCode(code)
  const write =
    typeof ClipboardItem !== "undefined" && navigator.clipboard.write
      ? navigator.clipboard.write([
          new ClipboardItem({ "text/plain": text.then((value) => new Blob([value], { type: "text/plain" })) }),
        ])
      : text.then((value) => navigator.clipboard.writeText(value))

  // The popup still offers a Copy button when the browser refuses
  write.catch((error) => console.warn("Unable to copy the code automatically:", error))
}
