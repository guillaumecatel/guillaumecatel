import { describe, expect, test } from 'bun:test'

import {
  type ColorValue,
  componentTokenErrors,
  contrast,
  contrastErrors,
  incompleteContexts,
  ownership,
  threshold,
  unreferenced,
} from './token-rules'

const srgb = (r: number, g: number, b: number): ColorValue => ({
  colorSpace: 'srgb',
  components: [r, g, b],
})
const WHITE = srgb(1, 1, 1)
const BLACK = srgb(0, 0, 0)
// About 4:1 on white: enough for large text only.
const GREY = srgb(0.5, 0.5, 0.5)

describe('unreferenced', () => {
  test('lists the sources the resolver ignores', () => {
    expect(
      unreferenced(['a.tokens.json', 'b.tokens.json'], ['a.tokens.json']),
    ).toEqual(['b.tokens.json is not referenced by tokens.resolver.json'])
  })
})

describe('ownership', () => {
  test('maps every token to its owner', () => {
    const { errors, ownerOf } = ownership({ base: ['a', 'b'], theme: ['c'] })
    expect(errors).toEqual([])
    expect(ownerOf.get('c')).toBe('theme')
  })

  test('reports a token declared twice', () => {
    expect(ownership({ base: ['a'], theme: ['a'] }).errors).toEqual([
      'a is declared by both "base" and "theme"',
    ])
  })
})

describe('incompleteContexts', () => {
  test('reports the tokens a context lacks', () => {
    expect(
      incompleteContexts('theme', { light: ['a', 'b'], dark: ['a'] }),
    ).toEqual(['theme/dark is missing b'])
    expect(incompleteContexts('theme', { light: ['a'], dark: ['a'] })).toEqual(
      [],
    )
  })
})

describe('componentTokenErrors', () => {
  test('accepts semantic aliases and documented literals', () => {
    expect(
      componentTokenErrors('components/switch.tokens.json', {
        switch: {
          $type: 'dimension',
          'track-width': {
            $value: { value: 2.25, unit: 'rem' },
            $description: 'Width of the track',
          },
          gap: { $value: '{space.xs}' },
          bg: { $type: 'color', $value: '{color.control.track}' },
        },
      }),
    ).toEqual([])
  })

  test('rejects primitives, themed literals and undocumented literals', () => {
    expect(
      componentTokenErrors('c.json', {
        x: {
          a: { $type: 'color', $value: '{palette.blue.500}' },
          b: { $type: 'color', $value: { colorSpace: 'srgb' } },
          c: { $type: 'dimension', $value: { value: 1, unit: 'rem' } },
        },
      }),
    ).toEqual([
      'c.json: x.a aliases the primitive {palette.blue.500}; use a semantic token',
      'c.json: x.b is a color: it must alias a semantic token',
      'c.json: x.c is a literal value: alias a semantic token or add a $description',
    ])
  })

  test('requires a role for the corners', () => {
    const errors = (value: unknown) =>
      componentTokenErrors('c.json', {
        x: { radius: { $type: 'dimension', $value: value, $description: 'x' } },
      })
    for (const role of [
      '{element.radius-sm}',
      '{card.radius}',
      '{radius.full}',
    ])
      expect(errors(role)).toEqual([])
    for (const raw of ['{radius.md}', { value: 1, unit: 'rem' }])
      expect(errors(raw)).toEqual([
        'c.json: x.radius must alias the role of its corners (control, surface, element or radius.full)',
      ])
  })

  test('inherits $type from groups', () => {
    expect(
      componentTokenErrors('c.json', {
        x: { $type: 'shadow', y: { $value: 'literal', $description: 'd' } },
      }),
    ).toEqual(['c.json: x.y is a shadow: it must alias a semantic token'])
  })
})

describe('contrast', () => {
  test('computes WCAG 2 ratios', () => {
    expect(contrast(BLACK, WHITE)).toBeCloseTo(21, 1)
    expect(contrast(WHITE, WHITE)).toBeCloseTo(1, 5)
  })

  test('uses 3:1 for large text and UI, 4.5:1 otherwise', () => {
    expect(threshold({ foreground: 'a', background: 'b' })).toBe(4.5)
    expect(
      threshold({ foreground: 'a', background: 'b', largeText: true }),
    ).toBe(3)
  })

  test('reports failing and unknown pairs', () => {
    const tokens = {
      fg: { $type: 'color', $value: GREY },
      bg: { $type: 'color', $value: WHITE },
    }
    const errors = contrastErrors(
      tokens,
      [
        { foreground: 'fg', background: 'bg' },
        { foreground: 'fg', background: 'bg', largeText: true },
        { foreground: 'missing', background: 'bg' },
      ],
      'theme=light',
    )
    expect(errors).toHaveLength(2)
    expect(errors[0]).toMatch(
      /^contrast \[theme=light\] fg on bg: 3\.\d\d:1, expected 4\.5:1$/,
    )
    expect(errors[1]).toBe('contrast: unknown token missing')
  })

  test('asks for 7:1 on text at level AAA, and nothing more for UI', () => {
    const tokens = {
      fg: { $type: 'color', $value: srgb(0.4, 0.4, 0.4) },
      bg: { $type: 'color', $value: WHITE },
    }
    const pairs = [
      { foreground: 'fg', background: 'bg' },
      { foreground: 'fg', background: 'bg', largeText: true },
    ]
    expect(contrastErrors(tokens, pairs, 'light')).toEqual([])
    expect(contrastErrors(tokens, pairs, 'light-high', 'AAA')).toEqual([
      expect.stringContaining('expected 7:1'),
    ])
  })
})
