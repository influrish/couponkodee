import path from 'node:path'

import { readSheet } from 'read-excel-file/node'
import { describe, expect, it } from 'vitest'

import { parseCsv, toCsv } from '../../lib/bulk-import/csv'
import { planImport, type ImportContext } from '../../lib/bulk-import/plan'
import { isPublicAddress } from '../../src/endpoints/remote-image'

const context: ImportContext = {
  stores: [{ id: 's1', name: 'Myntra', slug: 'myntra', affiliateUrl: 'https://myntra.com/', countries: ['IN'] }],
  categoryIds: { fashion: 'c1', beauty: 'c2' },
  couponKeys: [],
  dealKeys: [],
}

const HEADER = 'store_slug,type,title,category,countries,affiliate_link,code,discount,original_price,current_price,expires\n'
const plan = (body: string, extra: Partial<ImportContext> = {}) =>
  planImport(parseCsv(HEADER + body).rows, { ...context, ...extra })

const STORE = 'snitch,store,Snitch,fashion,IN|US,https://snitch.com/'
const COUPON = 'snitch,coupon,Sale,,,,SAVE10,10% OFF'

describe('parseCsv', () => {
  it('keeps commas, quotes and line breaks inside quoted cells', () => {
    const { rows } = parseCsv('\uFEFFName,Note\r\n"A, B","say ""hi""\nagain"\r\n\r\n')

    expect(rows).toEqual([{ name: 'A, B', note: 'say "hi"\nagain' }])
  })

  it('reads spreadsheet numbers, dates and empty cells back as text', () => {
    const csv = toCsv([['price', 'day', 'note'], [499, new Date('2027-03-31T00:00:00Z'), null]])

    expect(parseCsv(csv).rows).toEqual([{ price: '499', day: '2027-03-31', note: '' }])
  })

  it('rejects a file with an unclosed quote', () => {
    expect(() => parseCsv('name\n"broken')).toThrow(/quote/)
  })
})

describe('planImport', () => {
  it('links a coupon to a store in the same sheet, even when the coupon comes first', () => {
    const [coupon, store] = plan(`${COUPON}\n${STORE}`)

    expect(store).toMatchObject({ status: 'new', data: { slug: 'snitch', countries: ['IN', 'US'] } })
    expect(coupon).toMatchObject({ status: 'new', store: 'Snitch', data: { merchantSlug: 'snitch', countries: ['IN', 'US'] } })
  })

  it('links an offer to a store already on the site', () => {
    const [row] = plan('myntra,coupon,Sale,,,,A1,10% OFF')

    expect(row).toMatchObject({ status: 'new', store: 'Myntra', data: { affiliateUrl: 'https://myntra.com/' } })
  })

  it('rejects a coupon whose store does not exist', () => {
    expect(plan(COUPON)[0]).toMatchObject({ status: 'error', message: expect.stringContaining('No store') })
  })

  it('rejects the offers of a store row that has a problem', () => {
    const rows = plan(`snitch,store,Snitch,fashion,XX,https://snitch.com/\n${COUPON}`)

    expect(rows.map((r) => r.status)).toEqual(['error', 'error'])
    expect(rows[1].message).toMatch(/store row has a problem/)
  })

  it('skips offers already saved and repeats within the sheet', () => {
    const rows = plan(`${STORE}\n${COUPON}\n${COUPON}`)

    expect(rows.map((r) => r.status)).toEqual(['new', 'new', 'exists'])
    expect(plan(COUPON.replace('snitch', 'myntra'), { couponKeys: ['myntra::save10'] })[0].status).toBe('exists')
  })

  it('explains bad links, dates, prices and row types', () => {
    const rows = plan(
      'myntra,coupon,A,,,javascript:alert(1),C1,1\nmyntra,coupon,B,,,,C2,1,,,2027-02-31\nmyntra,deal,C,fashion,,,,,100,200\nmyntra,offer,D'
    )

    expect(rows.map((r) => r.message).join(' ')).toMatch(/https.*real date.*higher.*store, coupon or deal/)
  })

  it('accepts every row of the downloadable Excel sample', async () => {
    const sheet = await readSheet(path.resolve(__dirname, '../../public/bulk-upload-sample.xlsx'))
    const rows = planImport(parseCsv(toCsv(sheet)).rows, context)

    expect(rows.filter((r) => r.status !== 'new')).toEqual([])
    expect(rows).toHaveLength(7)
  })
})

describe('isPublicAddress', () => {
  it.each(['127.0.0.1', '10.1.2.3', '169.254.169.254', '192.168.0.1', '::1', '::ffff:127.0.0.1', 'fd00::1'])(
    'blocks the private address %s',
    (address) => expect(isPublicAddress(address)).toBe(false)
  )

  it('allows a public address', () => {
    expect(isPublicAddress('93.184.216.34')).toBe(true)
  })
})
