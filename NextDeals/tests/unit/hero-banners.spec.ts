import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

// @ts-expect-error jsdom ships without type declarations
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'

import { COUNTRIES, type CountryInfo } from '../../lib/countries-data'
import { getHeroSlides } from '../../lib/hero-banners'

const PUBLIC_DIR = path.resolve(__dirname, '../../public')
const BANNER_DIR = path.join(PUBLIC_DIR, 'banners')

const newCountry: CountryInfo = {
  ...COUNTRIES[0],
  code: 'FR',
  name: 'France',
  popularStores: ['Fnac', 'Cdiscount', 'Darty', 'Decathlon'],
}

describe('getHeroSlides', () => {
  it.each(COUNTRIES)('fills the desktop row with unique slides for $code', (country) => {
    const slides = getHeroSlides(country)

    expect(slides.length).toBeGreaterThanOrEqual(3)
    expect(new Set(slides.map((s) => s.id)).size).toBe(slides.length)

    const images = slides.flatMap((s) => (s.bannerImage ? [s.bannerImage] : []))
    expect(new Set(images).size).toBe(images.length)
    images.forEach((image) => expect(existsSync(path.join(PUBLIC_DIR, image))).toBe(true))
  })

  it('gives a newly added country text cards from its own stores, not another region artwork', () => {
    const slides = getHeroSlides(newCountry)

    expect(slides.map((s) => s.storeName)).toEqual(newCountry.popularStores)
    expect(slides.every((s) => s.bannerImage === null)).toBe(true)
    expect(slides[0].subtitle).toContain('France')
  })

  it('shows only the CMS banners for the visitor region, matching the code in any case', () => {
    const banners = [
      { storeName: 'Fnac', title: 'French offer', code: 'A', countryCode: ' fr ' },
      { storeName: 'Boots', title: 'UK offer', code: 'B', countryCode: 'UK' },
    ]

    expect(getHeroSlides(newCountry, banners).map((s) => s.title)).toEqual(['French offer'])
  })

  it('falls back to the region slides when no CMS banner applies', () => {
    const banners = [{ storeName: 'Boots', title: 'UK offer', code: 'B', countryCode: 'UK' }]

    expect(getHeroSlides(newCountry, banners)).toEqual(getHeroSlides(newCountry))
  })
})

describe('banner artwork', () => {
  it.each(readdirSync(BANNER_DIR).filter((file) => file.endsWith('.svg')))(
    '%s is well-formed SVG that a browser can render',
    (file) => {
      const source = readFileSync(path.join(BANNER_DIR, file), 'utf8')

      expect(() => new JSDOM(source, { contentType: 'image/svg+xml' })).not.toThrow()
    }
  )
})
