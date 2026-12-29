export type CsvRow = Record<string, string>

/** Splits CSV text into cells. Handles quoted commas, quotes and line breaks. */
function toCells(text: string): string[][] {
  const lines: string[][] = []
  let cells: string[] = []
  let cell = ""
  let quoted = false

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char !== '"') cell += char
      else if (text[i + 1] === '"') cell += text[++i]
      else quoted = false
    } else if (char === '"') {
      quoted = true
    } else if (char === ",") {
      cells.push(cell)
      cell = ""
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++
      lines.push([...cells, cell])
      cells = []
      cell = ""
    } else {
      cell += char
    }
  }

  if (quoted) throw new Error("The file has a quote that is never closed.")
  if (cell || cells.length) lines.push([...cells, cell])
  return lines
}

/** Reads the first line as column names. Blank lines are ignored. */
export function parseCsv(text: string): { columns: string[]; rows: CsvRow[] } {
  const [header = [], ...body] = toCells(text.replace(/^\uFEFF/, ""))
  const columns = header.map((name) => name.trim().toLowerCase())

  const rows = body
    .filter((cells) => cells.some((value) => value.trim()))
    .map((cells) => Object.fromEntries(columns.map((name, index) => [name, (cells[index] ?? "").trim()])))

  return { columns, rows }
}

function cellText(value: unknown): string {
  if (value === null || value === undefined) return ""
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  if (typeof value === "boolean") return value ? "yes" : "no"
  return String(value)
}

/** Turns spreadsheet rows into CSV text, so Excel and CSV files take the same path. */
export function toCsv(rows: readonly (readonly unknown[])[]): string {
  return rows
    .map((row) => row.map((value) => `"${cellText(value).replace(/"/g, '""')}"`).join(","))
    .join("\n")
}
