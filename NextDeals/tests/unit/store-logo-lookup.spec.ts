import { describe, expect, it } from 'vitest'

import { findStoreLogo } from '@/lib/store-logo-lookup'

const stores = [
  { name: 'Amazon', slug: 'amazon', logoUrl: '/api/media/file/amazon-in.png', countries: ['IN'] },
  { name: 'Amazon', slug: 'amazon-uk', logoUrl: '/api/media/file/amazon-uk.png', countries: ['UK'] },
  { name: 'Tata 1mg', slug: 'tata-1mg', logoUrl: '/api/media/file/1mg.png', countries: ['IN'] },
]

describe('findStoreLogo', () => {
  it('returns the logo of the store serving the visitor country', () => {
    expect(findStoreLogo(stores, 'amazon', 'UK')).toBe('/api/media/file/amazon-uk.png')
  })

  it('matches a merchant by store name regardless of spacing and case', () => {
    expect(findStoreLogo(stores, 'TATA 1MG', 'IN')).toBe('/api/media/file/1mg.png')
  })

  it('falls back to the bundled artwork for a merchant without a store', () => {
    expect(findStoreLogo(stores, 'Walmart', 'US')).toBe('/logos/walmart.png')
  })
})
