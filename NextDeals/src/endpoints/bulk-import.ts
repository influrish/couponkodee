/** POST /api/bulk-import: staff upload stores with their coupons and deals from one sheet. Only creates records. */
import type { CollectionSlug, Endpoint, PayloadRequest } from "payload"

import { parseCsv } from "../../lib/bulk-import/csv"
import { couponKey, dealKey, planImport, type ImportContext, type PlannedRow } from "../../lib/bulk-import/plan"
import { FILE_COLUMNS, MAX_FILE_BYTES, MAX_ROWS } from "../../lib/bulk-import/types"
import { isStaffRequest } from "../access/roles"
import { downloadImage } from "./remote-image"

const reply = (status: number, success: boolean, message: string, data: unknown = null) =>
  Response.json({ success, message, data }, { status })

async function findAll(req: PayloadRequest, collection: CollectionSlug): Promise<any[]> {
  const { docs } = await req.payload.find({ collection, req, depth: 0, pagination: false, overrideAccess: false })
  return docs
}

async function buildContext(req: PayloadRequest): Promise<ImportContext> {
  const [stores, categories, coupons, deals] = await Promise.all([
    findAll(req, "stores"),
    findAll(req, "categories"),
    findAll(req, "coupon-offers"),
    findAll(req, "products"),
  ])

  return {
    stores: stores.map((s) => ({ ...s, id: String(s.id) })),
    categoryIds: Object.fromEntries(categories.map((c) => [String(c.slug), String(c.id)])),
    couponKeys: coupons.map((c) => couponKey(String(c.merchantSlug ?? ""), String(c.code ?? ""))),
    dealKeys: deals.map((d) => dealKey(String(d.slug))),
  }
}

const COLLECTIONS: Record<string, CollectionSlug> = { store: "stores", coupon: "coupon-offers", deal: "products" }

const create = (req: PayloadRequest, collection: CollectionSlug, data: unknown, file?: any) =>
  req.payload.create({ collection, data: data as any, file, req, overrideAccess: false })

/** A missing picture should not cost the deal, so failures come back as a note. */
async function addPicture(req: PayloadRequest, row: PlannedRow) {
  if (!row.imageLink) return {}
  try {
    const file = await downloadImage(row.imageLink, String(row.data?.slug))
    const media = await create(req, "media", { alt: row.label }, file)
    return { images: [{ image: media.id, alt: row.label }] }
  } catch (error) {
    req.payload.logger.warn({ err: error, line: row.line }, "Bulk upload picture was skipped")
    return { note: `Added without its picture: ${(error as Error).message}.` }
  }
}

/** Saves one row at a time, stores first, so a rejected row never stops the others. */
async function save(req: PayloadRequest, context: ImportContext, rows: PlannedRow[]): Promise<PlannedRow[]> {
  const storeIds = new Map(context.stores.map((store) => [store.slug.toLowerCase(), store.id]))
  const ordered = [...rows].sort((a, b) => Number(b.type === "store") - Number(a.type === "store"))
  const results: PlannedRow[] = []

  for (const row of ordered) {
    if (row.status !== "new") {
      results.push(row)
      continue
    }
    try {
      if (row.type === "store") {
        const store = await create(req, "stores", row.data)
        storeIds.set(String(row.data?.slug), String(store.id))
        results.push(row)
        continue
      }
      const store = storeIds.get(row.storeSlug.toLowerCase())
      if (!store) throw new Error("Its store was not added, so this was not added either.")

      const { note, ...picture } = await addPicture(req, row)
      await create(req, COLLECTIONS[row.type], { ...row.data, store, ...picture })
      results.push({ ...row, message: note })
    } catch (error) {
      req.payload.logger.error({ err: error, line: row.line }, "Bulk upload row was not saved")
      results.push({ ...row, status: "error", message: error instanceof Error ? error.message : "Could not be saved" })
    }
  }

  return results.sort((a, b) => a.line - b.line)
}

export const bulkImportEndpoint: Endpoint = {
  path: "/bulk-import",
  method: "post",
  handler: async (req) => {
    if (!isStaffRequest(req)) return reply(403, false, "Sign in as an admin or editor to upload.")
    // A JSON content type cannot be sent cross-site without a CORS preflight
    if (!req.headers.get("content-type")?.startsWith("application/json")) {
      return reply(415, false, "Send the request as JSON.")
    }

    try {
      const body = (await req.json?.()) as { csv?: unknown; save?: unknown } | undefined
      if (typeof body?.csv !== "string" || !body.csv.trim()) return reply(400, false, "The file is empty.")
      if (Buffer.byteLength(body.csv) > MAX_FILE_BYTES) return reply(413, false, "The file has too much data.")

      let parsed: ReturnType<typeof parseCsv>
      try {
        parsed = parseCsv(body.csv)
      } catch (error) {
        return reply(400, false, (error as Error).message)
      }

      const missing = FILE_COLUMNS.filter((column) => !parsed.columns.includes(column))
      if (missing.length) return reply(400, false, `The file is missing these columns: ${missing.join(", ")}.`)
      if (parsed.rows.length === 0) return reply(400, false, "The file has column names but no rows.")
      if (parsed.rows.length > MAX_ROWS) return reply(413, false, `Upload at most ${MAX_ROWS} rows at a time.`)

      const context = await buildContext(req)
      const planned = planImport(parsed.rows, context)
      const rows = body.save === true ? await save(req, context, planned) : planned

      return reply(200, true, body.save === true ? "Upload finished." : "File checked.", {
        saved: body.save === true,
        rows: rows.map(({ data: _data, imageLink: _imageLink, ...row }) => row),
      })
    } catch (error) {
      req.payload.logger.error({ err: error }, "Bulk upload failed")
      return reply(500, false, "The upload failed. Nothing more was saved. Try again.")
    }
  },
}
