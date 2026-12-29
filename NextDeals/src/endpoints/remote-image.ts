/** Downloads a picture named in an upload sheet, refusing anything that is not a small public image. */
import { lookup } from "node:dns/promises"
import { BlockList, isIP } from "node:net"

const MAX_BYTES = 2_000_000
const TIMEOUT_MS = 10_000
// SVG is left out because it can carry scripts
const EXTENSIONS: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }

const PRIVATE_RANGES = [
  ["0.0.0.0", 8, "ipv4"], ["10.0.0.0", 8, "ipv4"], ["100.64.0.0", 10, "ipv4"], ["127.0.0.0", 8, "ipv4"],
  ["169.254.0.0", 16, "ipv4"], ["172.16.0.0", 12, "ipv4"], ["192.168.0.0", 16, "ipv4"],
  ["::", 127, "ipv6"], ["fc00::", 7, "ipv6"], ["fe80::", 10, "ipv6"],
] as const

let privateNetworks: BlockList | undefined

// Built on first use: this module is also bundled for runtimes that never download pictures
function getPrivateNetworks(): BlockList {
  if (!privateNetworks) {
    privateNetworks = new BlockList()
    for (const [address, prefix, type] of PRIVATE_RANGES) privateNetworks.addSubnet(address, prefix, type)
  }
  return privateNetworks
}

export function isPublicAddress(address: string): boolean {
  const family = isIP(address)
  return family !== 0 && !getPrivateNetworks().check(address, family === 4 ? "ipv4" : "ipv6")
}

async function readLimited(response: Response): Promise<Buffer> {
  const chunks: Uint8Array[] = []
  let size = 0
  for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) {
    size += chunk.byteLength
    if (size > MAX_BYTES) throw new Error("the picture is larger than 2 MB")
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

export async function downloadImage(link: string, name: string) {
  const url = new URL(link)
  if (url.protocol !== "https:") throw new Error("the picture link must start with https://")

  // Keeps the server from being pointed at its own network
  const addresses = await lookup(url.hostname, { all: true })
  if (!addresses.every(({ address }) => isPublicAddress(address))) throw new Error("that address is not allowed")

  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!response.ok) throw new Error(`the picture link returned ${response.status}`)

  const mimetype = response.headers.get("content-type")?.split(";")[0].trim() ?? ""
  if (!EXTENSIONS[mimetype]) throw new Error("the picture must be a PNG, JPG or WebP file")

  const data = await readLimited(response)
  return { data, mimetype, name: `${name}.${EXTENSIONS[mimetype]}`, size: data.length }
}
