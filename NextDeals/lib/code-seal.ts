/**
 * Server only: encrypts coupon codes before they are sent to the browser.
 * Without CODE_SECRET nothing is changed, so a missing setting never hides codes
 * from shoppers.
 */
import { createCipheriv, createDecipheriv, createHash, createHmac } from "node:crypto"

import { SEALED_PREFIX, isSealed } from "@/lib/sealed-code"

const ALGORITHM = "aes-256-gcm"
const IV_BYTES = 12
const TAG_BYTES = 16
const HINT_LENGTH = 2

/** Plain byte arrays keep Node's crypto typings happy across TypeScript versions. */
const bytes = (data: Buffer): Uint8Array => new Uint8Array(data)

function join(...parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((total, part) => total + part.length, 0))
  let offset = 0
  for (const part of parts) {
    out.set(part, offset)
    offset += part.length
  }
  return out
}

function getKey(): Uint8Array | null {
  const secret = process.env.CODE_SECRET?.trim()
  return secret ? bytes(createHash("sha256").update(secret).digest()) : null
}

function seal(code: string, key: Uint8Array): string {
  if (!code || isSealed(code)) return code
  // Derived from the code, so one code always seals to one value and de-duplication keeps working
  const iv = bytes(createHmac("sha256", key).update(code).digest()).subarray(0, IV_BYTES)
  const cipher = createCipheriv(ALGORITHM, key, iv)
  const body = join(bytes(cipher.update(code, "utf8")), bytes(cipher.final()))
  const hint = code.length > HINT_LENGTH ? code.slice(-HINT_LENGTH) : ""
  const packed = join(iv, bytes(cipher.getAuthTag()), body)
  return `${SEALED_PREFIX}${hint}:${Buffer.from(packed).toString("base64url")}`
}

/** Returns the original code, or null when the value is not one this server sealed. */
export function openCode(sealed: string): string | null {
  const key = getKey()
  if (!key || !isSealed(sealed)) return null

  const data = bytes(Buffer.from(sealed.slice(sealed.lastIndexOf(":") + 1), "base64url"))
  if (data.length <= IV_BYTES + TAG_BYTES) return null

  try {
    const decipher = createDecipheriv(ALGORITHM, key, data.subarray(0, IV_BYTES))
    decipher.setAuthTag(data.subarray(IV_BYTES, IV_BYTES + TAG_BYTES))
    const plain = join(bytes(decipher.update(data.subarray(IV_BYTES + TAG_BYTES))), bytes(decipher.final()))
    return Buffer.from(plain).toString("utf8")
  } catch (error) {
    console.warn("Rejected a code that could not be decrypted:", error instanceof Error ? error.message : error)
    return null
  }
}

/** Copies the data, sealing the `code` of every offer-like object (one that has a title). */
export function sealCodes<T>(data: T): T {
  const key = getKey()
  if (!key) return data

  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(walk)
    if (value === null || typeof value !== "object" || Object.getPrototypeOf(value) !== Object.prototype) return value

    const entries = Object.entries(value).map(([name, child]) => [name, walk(child)] as const)
    const copy = Object.fromEntries(entries) as Record<string, unknown>
    if (typeof copy.title === "string" && typeof copy.code === "string") copy.code = seal(copy.code, key)
    return copy
  }

  return walk(data) as T
}
