import { describe, expect, test } from 'bun:test'

import { exportsMap, sameExports } from './exports'

describe('exportsMap', () => {
  test('points every module to its sources, sorted', () => {
    const map = exportsMap(['tabs', 'button'])
    expect(Object.keys(map)).toEqual(['./button', './package.json', './tabs'])
    expect(map['./tabs']).toEqual({
      types: './src/tabs/index.ts',
      svelte: './src/tabs/index.ts',
      default: './src/tabs/index.ts',
    })
    expect(map['./package.json']).toBe('./package.json')
  })
})

describe('sameExports', () => {
  test('compares data and key order', () => {
    expect(sameExports(exportsMap(['a']), exportsMap(['a']))).toBe(true)
    expect(sameExports(exportsMap(['a']), exportsMap(['a', 'b']))).toBe(false)
    expect(sameExports({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(false)
  })
})
