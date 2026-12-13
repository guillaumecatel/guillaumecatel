import { describe, expect, test } from 'bun:test'

import {
  diffTokens,
  inputKey,
  type Resolver,
  readersOf,
  renderReport,
  type TokenSet,
} from './token-diff'

const token = (value: unknown, aliasOf?: string) => ({
  $type: 'color',
  $value: value,
  ...(aliasOf ? { aliasOf } : {}),
})

/** Resolver over fixed sets, keyed by `inputKey`. */
const resolver = (sets: Record<string, TokenSet>): Resolver => ({
  apply: (input) => sets[inputKey(input)],
  listPermutations: () =>
    Object.keys(sets).map((key) =>
      Object.fromEntries(key.split(', ').map((pair) => pair.split('='))),
    ),
})

describe('inputKey', () => {
  test('is independent of the input order', () => {
    expect(inputKey({ theme: 'acme', scheme: 'dark' })).toBe(
      'scheme=dark, theme=acme',
    )
  })
})

describe('diffTokens', () => {
  const base = resolver({
    'scheme=light': { a: token(1), b: token(2), gone: token(3) },
    'scheme=dark': { a: token(1), b: token(4), gone: token(3) },
  })
  const head = resolver({
    'scheme=light': { a: token(1), b: token(5), fresh: token(6) },
    'scheme=dark': { a: token(1), b: token(4), fresh: token(6) },
  })

  test('finds added, removed and changed tokens per permutation', () => {
    const diff = diffTokens(base, head)
    expect([...diff.added]).toEqual(['fresh'])
    expect([...diff.removed]).toEqual(['gone'])
    expect([...diff.changed.keys()]).toEqual(['b'])
    expect(diff.changed.get('b')?.get('scheme=light')).toBe('2 → 5')
    expect(diff.permutations).toBe(2)
  })

  test('compares aliases rather than resolved values', () => {
    const diff = diffTokens(
      resolver({ 'scheme=light': { a: token(1, 'x') } }),
      resolver({ 'scheme=light': { a: token(1, 'y') } }),
    )
    expect(diff.changed.get('a')?.get('scheme=light')).toBe('{x} → {y}')
  })

  test('falls back to the base default for a new modifier', () => {
    const diff = diffTokens(
      resolver({ 'scheme=light': { a: token(1) } }),
      resolver({ 'density=compact, scheme=light': { a: token(1) } }),
    )
    expect(diff.added.size + diff.removed.size + diff.changed.size).toBe(0)
  })
})

describe('readersOf', () => {
  test('matches whole variable names only', () => {
    const files = [
      { name: 'button', source: 'h-(--ds-button-height-md)' },
      { name: 'badge', source: 'h-(--ds-button-height-md-x)' },
    ]
    expect(readersOf('button.height-md', files)).toEqual(['button'])
  })
})

describe('renderReport', () => {
  test('says when nothing changed', () => {
    expect(
      renderReport({
        added: new Set(),
        removed: new Set(),
        changed: new Map(),
        permutations: 1,
      }),
    ).toBe('## Design tokens diff\n\nNo token changes.')
  })

  test('flags removals as breaking and collapses uniform changes', () => {
    const report = renderReport(
      {
        added: new Set(['fresh']),
        removed: new Set(['gone']),
        changed: new Map([
          [
            'b',
            new Map([
              ['scheme=light', '1 → 2'],
              ['scheme=dark', '1 → 2'],
            ]),
          ],
        ]),
        permutations: 2,
      },
      (id) => (id === 'gone' ? ['button'] : []),
    )
    expect(report).toContain('**1** added · **1** changed · **1** removed')
    expect(report).toContain('### ⚠️ Removed (breaking)')
    expect(report).toContain('- `gone` — still read by button')
    expect(report).toContain('| `b` | 1 → 2 | — |')
    expect(report).toContain('- `fresh`')
  })

  test('details changes that differ per permutation', () => {
    const report = renderReport({
      added: new Set(),
      removed: new Set(),
      changed: new Map([['b', new Map([['scheme=dark', '1 → 2']])]]),
      permutations: 2,
    })
    expect(report).toContain('| `b` | scheme=dark: 1 → 2 | — |')
  })
})
