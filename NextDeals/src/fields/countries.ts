import type { Field } from "payload"

import { COUNTRIES } from "../../lib/countries-data"

/** Regions a store or offer belongs to. New countries appear here automatically. */
export const countriesField = (description: string): Field => ({
  name: "countries",
  type: "select",
  hasMany: true,
  options: COUNTRIES.filter((c) => c.code !== "GLOBAL").map((c) => ({ label: c.name, value: c.code })),
  admin: { description },
})
