import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

const renderConfig = readFileSync(path.join(process.cwd(), '..', 'render.yaml'), 'utf8')

describe('render.yaml', () => {
  it('keeps admin uploads on a persistent disk so a deploy cannot delete them', () => {
    expect(renderConfig).toMatch(
      /^ {4}disk:\n {6}name: media\n {6}mountPath: \/opt\/render\/project\/src\/NextDeals\/media\n/m,
    )
  })

  it.each(['MONGODB_URI', 'PAYLOAD_SECRET', 'STOREFRONT_URL'])('keeps the %s setting', (key) => {
    expect(renderConfig).toContain(`- key: ${key}`)
  })
})
