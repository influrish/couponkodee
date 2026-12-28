import { existsSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { getBrandLogo, withSuppliedLogo } from '@/lib/brand-logos'
import { resolveStoreLogo } from '@/lib/db-stores'
import { getAllStores } from '@/lib/stores-data'

describe('brand logo resolution', () => {
  it('returns the supplied artwork for a regional store slug', () => {
    expect(getBrandLogo('amazon-ca')).toBe('/logos/amazon.jpg')
    expect(getBrandLogo('carrefour-ae')).toBe('/logos/carrefour.avif')
  })

  it('replaces a stale logo path saved in the database with the supplied artwork', () => {
    expect(withSuppliedLogo('/logos/nykaa.svg')).toBe('/logos/nykaa.webp')
  })

  it('leaves uploaded media and external logo URLs unchanged', () => {
    for (const url of ['/api/media/file/zepto.png', 'https://example.com/logo.png']) {
      expect(withSuppliedLogo(url)).toBe(url)
    }
  })

  it('points every listed store at a logo file that exists', () => {
    const missing = getAllStores()
      .map((store) => store.logoUrl ?? '')
      .filter((url) => !existsSync(path.join(process.cwd(), 'public', url)))

    expect(missing).toEqual([])
  })
})

describe('store logo priority', () => {
  const uploaded = { logo: { url: '/api/media/file/walmart.png' } }

  it('uses the supplied artwork instead of an admin upload for the same brand', () => {
    expect(resolveStoreLogo(uploaded, 'walmart-ca')).toBe('/logos/walmart.png')
  })

  it('keeps the admin upload for a brand without supplied artwork', () => {
    expect(resolveStoreLogo(uploaded, '2gud')).toBe('/api/media/file/walmart.png')
  })
})
