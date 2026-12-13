import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'

import { Glob } from 'bun'

const SRC = new URL('..', import.meta.url).pathname

/** A message read by a computed name: `m[\`${key}.title\`]`, `m[name]`. */
const COMPUTED = /\bm\[(?!\s*'[^']+'\s*\])[^\]]*\]/g

describe('messages', () => {
  // The bundler keeps every message of the app for an island that reads one
  // by a computed name: name them in full (`m['….title']`), or map them.
  test('the browser code reads each message by its full name', () => {
    const computed: string[] = []
    for (const file of new Glob('**/*.{svelte,ts}').scanSync(SRC)) {
      if (file.startsWith('messages/') || file.endsWith('.test.ts')) continue
      const source = readFileSync(SRC + file, 'utf8')
      for (const [access] of source.matchAll(COMPUTED)) {
        computed.push(`${file}: ${access}`)
      }
    }
    expect(computed).toEqual([])
  })
})
