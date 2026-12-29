/**
 * Returns a function that accepts an entry only the first time, judged by any of
 * its keys (id, merchant and title, code). Used where offers from two sources merge.
 */
export function createUniqueFilter() {
  const seen = new Set<string>()

  return (...keys: (string | null | undefined)[]): boolean => {
    const present = keys.filter((key): key is string => Boolean(key))
    if (present.some((key) => seen.has(key))) return false
    present.forEach((key) => seen.add(key))
    return true
  }
}
