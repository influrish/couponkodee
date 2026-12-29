import { existsSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { planRegionalStores } from '../../lib/regional-stores'
import { createUniqueFilter } from '../../lib/unique-offers'

describe('planRegionalStores', () => {
  it('lists a brand only in regions that do not already have it', () => {
    const plan = planRegionalStores([{ slug: 'apple-us' }, { slug: 'ikea' }])
    const countriesOf = (slug: string) => plan.find((store) => store.slug === slug)?.countries

    expect(countriesOf('apple-global')).not.toContain('US')
    expect(countriesOf('ikea-global')).toContain('US')
  })

  it('plans nothing on a second run', () => {
    const first = planRegionalStores([])

    expect(planRegionalStores(first)).toEqual([])
  })

  it('points every store at a bundled logo and claims no offers', () => {
    for (const store of planRegionalStores([])) {
      expect(existsSync(path.resolve(__dirname, '../../public', `.${store.customLogoUrl}`))).toBe(true)
      expect(store).toMatchObject({ couponsCount: 0, hasCoupons: false, hasCashback: false, isVerified: false })
    }
  })
})

describe('createUniqueFilter', () => {
  it('rejects an entry that repeats any earlier key', () => {
    const isNew = createUniqueFilter()

    expect(isNew('id-1', 'amazon::sale')).toBe(true)
    expect(isNew('id-1', 'amazon us::sale')).toBe(false)
    expect(isNew('id-2', 'amazon::sale')).toBe(false)
    expect(isNew('id-3', undefined)).toBe(true)
  })
})
