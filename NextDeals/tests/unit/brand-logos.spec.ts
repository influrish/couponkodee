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
  const url = '/api/media/file/walmart-new.png'
  const newUpload = { logo: { url, updatedAt: '2026-12-29T10:00:00Z' } }
  const lostUpload = { logo: { url, updatedAt: '2026-12-23T10:00:00Z' } }

  it('shows a new admin upload instead of the bundled artwork', () => {
    expect(resolveStoreLogo(newUpload, 'walmart-ca')).toBe(url)
  })

  it('shows the bundled artwork when the only upload is a lost one', () => {
    expect(resolveStoreLogo(lostUpload, 'walmart-ca')).toBe('/logos/walmart.png')
  })

  it('shows a new admin upload even when an old local logo path is saved', () => {
    const store = { ...newUpload, customLogoUrl: '/logos/walmart.svg' }

    expect(resolveStoreLogo(store, 'walmart')).toBe(url)
  })

  it('keeps the existing upload for a brand without bundled artwork', () => {
    expect(resolveStoreLogo(lostUpload, '2gud')).toBe(url)
  })
})
