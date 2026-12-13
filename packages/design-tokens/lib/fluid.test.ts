import { describe, expect, test } from 'bun:test'

import { FLUID_EXTENSION, fluidPreferred, fluidTransform } from './fluid'

describe('fluidPreferred', () => {
  test('reaches min at the start of the range and max at its end', () => {
    // 2.25rem at 40rem, 4rem at 80rem: 0.5rem + 4.375vw.
    expect(fluidPreferred(2.25, 4, 40, 80)).toBe('calc(0.5rem + 4.375vw)')
  })

  test('rounds to four decimals', () => {
    expect(fluidPreferred(3, 5.5, 40, 80)).toBe('calc(0.5rem + 6.25vw)')
    expect(fluidPreferred(1, 2, 40, 70)).toBe('calc(-0.3333rem + 3.3333vw)')
  })

  test('rejects sizes too far apart for the browser zoom', () => {
    expect(() => fluidPreferred(3, 8, 40, 80)).toThrow(RangeError)
  })

  test('rejects inverted sizes and ranges', () => {
    expect(() => fluidPreferred(4, 2, 40, 80)).toThrow(RangeError)
    expect(() => fluidPreferred(2, 4, 80, 40)).toThrow(RangeError)
  })
})

const dimension = (id: string, value: number, unit = 'rem') => ({
  id,
  $type: 'dimension',
  $value: { value, unit },
})

const tokensSet = Object.fromEntries(
  [
    dimension('font-size.4xl', 2.25),
    dimension('font-size.6xl', 4),
    dimension('font-size.px', 16, 'px'),
    dimension('breakpoint.sm', 40),
    dimension('breakpoint.xl', 80),
  ].map((token) => [token.id, token]),
)

const size = (extension: unknown, aliasOf?: string) => ({
  ...dimension('title.size.display', 4),
  aliasOf,
  $extensions:
    extension === undefined ? undefined : { [FLUID_EXTENSION]: extension },
})
const MAX = 'font-size.6xl'

const transform = fluidTransform((id) => `--ds-${id.replaceAll('.', '-')}`)
// The tokens are minimal stand-ins of Terrazzo's normalized tokens.
const run = (token: unknown) =>
  transform(token as never, { tokensSet, permutation: {} } as never)

describe('fluidTransform', () => {
  test('turns a fluid size into a clamp()', () => {
    expect(run(size({ min: '{font-size.4xl}' }, MAX))).toBe(
      'clamp(var(--ds-font-size-4xl), calc(0.5rem + 4.375vw), var(--ds-font-size-6xl))',
    )
  })

  test('leaves other tokens to the default transform', () => {
    expect(run(size(undefined, MAX))).toBeUndefined()
    expect(run(tokensSet['font-size.4xl'])).toBeUndefined()
  })

  test('requires an alias as min', () => {
    expect(() => run(size({ min: '2rem' }, MAX))).toThrow(/must alias/)
  })

  test('requires an aliased size', () => {
    expect(() => run(size({ min: '{font-size.4xl}' }))).toThrow(
      /must alias a font size/,
    )
  })

  test('requires sizes in rem', () => {
    expect(() => run(size({ min: '{font-size.px}' }, MAX))).toThrow(/in rem/)
  })
})
