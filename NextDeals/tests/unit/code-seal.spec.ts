import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { openCode, sealCodes } from '@/lib/code-seal'
import { maskedCode } from '@/lib/sealed-code'

const offer = { title: 'Flat 20% off', code: 'HEALTHCARE20' }

describe('coupon code sealing', () => {
  beforeEach(() => vi.stubEnv('CODE_SECRET', 'unit-test-secret'))
  afterEach(() => vi.unstubAllEnvs())

  it('removes the full code from data sent to the browser', () => {
    const sealed = sealCodes({ stores: [{ offers: [offer] }] })

    expect(JSON.stringify(sealed)).not.toContain('HEALTHCARE20')
    expect(maskedCode(sealed.stores[0].offers[0].code)).toBe('••••20')
  })

  it('returns the original code to the server', () => {
    expect(openCode(sealCodes(offer).code)).toBe('HEALTHCARE20')
  })

  it('rejects a sealed code that was tampered with', () => {
    const { code } = sealCodes(offer)

    expect(openCode(`${code.slice(0, -4)}AAAA`)).toBeNull()
  })

  it('leaves country codes and other titleless objects alone', () => {
    expect(sealCodes({ name: 'India', code: 'IN' })).toEqual({ name: 'India', code: 'IN' })
  })

  it('changes nothing when no secret is configured', () => {
    vi.stubEnv('CODE_SECRET', '')

    expect(sealCodes(offer)).toBe(offer)
  })
})
