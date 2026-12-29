"use client"

import { useState } from "react"

import { toCsv } from "../../../lib/bulk-import/csv"
import { MAX_FILE_BYTES, REQUIRED, ROW_TYPES, SAMPLE_FILE } from "../../../lib/bulk-import/types"

interface Row {
  line: number
  type: string
  label: string
  store: string
  status: "new" | "exists" | "error"
  message?: string
}

/** Excel files are read in the browser; only their text is sent to the server. */
async function readAsCsv(file: File): Promise<string> {
  if (!/\.xlsx$/i.test(file.name)) return file.text()
  const { readSheet } = await import("read-excel-file/browser")
  return toCsv(await readSheet(file))
}

const STATUS_TEXT = {
  checked: { new: "Ready to add", exists: "Skipped", error: "Needs fixing" },
  saved: { new: "Added", exists: "Skipped", error: "Not added" },
}

export function BulkUploadForm() {
  const [csv, setCsv] = useState("")
  const [rows, setRows] = useState<Row[]>([])
  const [isSaved, setIsSaved] = useState(false)
  const [error, setError] = useState("")
  const [isBusy, setIsBusy] = useState(false)

  const readyCount = rows.filter((row) => row.status === "new").length

  const readFile = async (file?: File) => {
    setRows([])
    setIsSaved(false)
    setError("")
    setCsv("")
    if (!file) return
    if (file.size > MAX_FILE_BYTES) return setError("The file is larger than 1 MB.")
    try {
      setCsv(await readAsCsv(file))
    } catch {
      setError("The file could not be read. Save it as .xlsx or .csv and try again.")
    }
  }

  const send = async (save: boolean) => {
    setIsBusy(true)
    setError("")
    try {
      const response = await fetch("/api/bulk-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ csv, save }),
      })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      setRows(result.data.rows)
      setIsSaved(result.data.saved)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The upload failed.")
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <div className="ck-bulk">
      <h1>Bulk Upload</h1>
      <p>Add stores with their coupons and deals from one sheet. Existing records are never changed or deleted.</p>

      <div>
        <strong>1. Fill in the sample sheet</strong>
        <a href={SAMPLE_FILE} download>
          Download sample sheet (Excel)
        </a>
        <small>
          One row per item. <b>store_slug</b> links a coupon or deal to its store. For a store already on the site,
          write its slug and leave out the store row.
        </small>
        {ROW_TYPES.map((type) => (
          <small key={type}>
            A {type} row needs: {REQUIRED[type].join(", ")}
          </small>
        ))}
        <small>Delete the example rows before uploading.</small>
      </div>

      <label>
        <strong>2. Choose your file (.xlsx or .csv)</strong>
        <input type="file" accept=".xlsx,.csv" onChange={(event) => readFile(event.target.files?.[0])} />
      </label>

      <div className="ck-bulk__actions">
        <button type="button" className="btn btn--style-secondary" disabled={!csv || isBusy} onClick={() => send(false)}>
          3. Check file
        </button>
        <button
          type="button"
          className="btn btn--style-primary"
          disabled={isBusy || isSaved || readyCount === 0}
          onClick={() => send(true)}
        >
          {isBusy ? "Working..." : `4. Add ${readyCount} rows`}
        </button>
      </div>

      {error && <p role="alert" className="ck-bulk__error">{error}</p>}

      {rows.length > 0 && (
        <table>
          <caption role="status">
            {isSaved ? "Upload finished" : "Preview, nothing is saved yet"}: {readyCount} {isSaved ? "added" : "ready"},{" "}
            {rows.filter((row) => row.status === "exists").length} skipped,{" "}
            {rows.filter((row) => row.status === "error").length} with problems
          </caption>
          <thead>
            <tr>
              <th>Line</th>
              <th>Type</th>
              <th>Name</th>
              <th>Store</th>
              <th>Result</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.line} data-status={row.status}>
                <td>{row.line}</td>
                <td>{row.type}</td>
                <td>{row.label}</td>
                <td>{row.store}</td>
                <td>{STATUS_TEXT[isSaved ? "saved" : "checked"][row.status]}</td>
                <td>{row.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
