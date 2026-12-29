/** Adds international brand stores to regions that lack them. Safe to run again: it never edits a store. */
import dotenv from "dotenv"
import { getPayload } from "payload"

import { planRegionalStores, type ExistingStore } from "../lib/regional-stores"

dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })
const { default: config } = await import("../src/payload.config")

try {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: "stores", limit: 1000, depth: 0 })
  const stores = planRegionalStores(docs as unknown as ExistingStore[])

  for (const store of stores) {
    await payload.create({ collection: "stores", data: store as any })
    console.log(`Added ${store.name} (${store.countries.join(", ")})`)
  }
  console.log(`Done: ${stores.length} stores added.`)
  process.exit(0)
} catch (error) {
  console.error("Seeding regional stores failed:", error)
  process.exit(1)
}
