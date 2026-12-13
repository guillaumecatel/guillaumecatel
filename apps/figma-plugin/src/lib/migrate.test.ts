import { describe, expect, test } from 'bun:test'

import { migrateCollections } from './migrate'

const collection = (name: string, modes: string[]) => ({
  name,
  modes: modes.map((mode, index) => ({
    modeId: `${name}:${index}`,
    name: mode,
  })),
  renameMode(modeId: string, to: string) {
    const mode = this.modes.find((m) => m.modeId === modeId)
    if (mode) mode.name = to
  },
})
const names = (c: ReturnType<typeof collection>) => [
  c.name,
  ...c.modes.map((mode) => mode.name),
]

describe('migrateCollections', () => {
  test('renames the collections of an earlier version', () => {
    const theme = collection('Theme', ['light', 'dark', 'high-contrast'])
    const brand = collection('Brand', ['default', 'alt'])
    migrateCollections([theme, brand])
    expect(names(theme)).toEqual(['Scheme', 'light', 'dark', 'light-high'])
    expect(names(brand)).toEqual(['Theme', 'bauhaus', 'cherry-blossom'])
  })

  test('changes nothing in an up-to-date file, or an empty one', () => {
    const theme = collection('Theme', ['bauhaus', 'cherry-blossom'])
    const scheme = collection('Scheme', ['light', 'dark'])
    migrateCollections([theme, scheme])
    expect(names(theme)).toEqual(['Theme', 'bauhaus', 'cherry-blossom'])
    expect(names(scheme)).toEqual(['Scheme', 'light', 'dark'])
    expect(() => migrateCollections([])).not.toThrow()
  })
})
