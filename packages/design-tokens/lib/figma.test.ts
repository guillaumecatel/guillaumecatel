import { describe, expect, test } from 'bun:test'

import {
  effectStyle,
  figmaName,
  figmaValue,
  firstFamily,
  isRelative,
  type ResolvedToken,
  rawValue,
  shadowColorId,
  textStyle,
  toMilliseconds,
  toPixels,
  toRGBA,
  variableType,
} from './figma'

const px = (value: number) => ({ value, unit: 'px' })
const rem = (value: number) => ({ value, unit: 'rem' })
const oklch = (l: number, c: number, h: number, alpha = 1) => ({
  colorSpace: 'oklch',
  components: [l, c, h],
  alpha,
})

describe('units', () => {
  test('converts rem to pixels against a 16px root', () => {
    expect(toPixels(rem(1.5))).toBe(24)
    expect(toPixels(px(3))).toBe(3)
  })

  test('rejects units Figma cannot express', () => {
    expect(() => toPixels({ value: 50, unit: 'vw' })).toThrow('vw')
  })

  test('converts durations to milliseconds', () => {
    expect(toMilliseconds({ value: 0.2, unit: 's' })).toBe(200)
    expect(toMilliseconds({ value: 120, unit: 'ms' })).toBe(120)
  })

  test('keeps the first family of a font stack', () => {
    expect(firstFamily(['Geist Mono', 'monospace'])).toBe('Geist Mono')
    expect(firstFamily('Instrument Sans')).toBe('Instrument Sans')
    expect(() => firstFamily([])).toThrow()
  })
})

describe('toRGBA', () => {
  test('converts OKLCH to sRGB channels between 0 and 1', () => {
    expect(toRGBA(oklch(1, 0, 0))).toEqual({ r: 1, g: 1, b: 1, a: 1 })
    expect(toRGBA(oklch(0, 0, 0, 0.5))).toEqual({ r: 0, g: 0, b: 0, a: 0.5 })
  })

  test('clips colors outside the sRGB gamut', () => {
    const { r, g, b } = toRGBA(oklch(0.7, 0.4, 145))
    for (const channel of [r, g, b]) {
      expect(channel).toBeGreaterThanOrEqual(0)
      expect(channel).toBeLessThanOrEqual(1)
    }
  })

  test('reads a missing component as 0', () => {
    expect(toRGBA({ colorSpace: 'oklch', components: [1, 0, 'none'] })).toEqual(
      { r: 1, g: 1, b: 1, a: 1 },
    )
  })
})

describe('variables', () => {
  test('maps DTCG types to Figma variable types', () => {
    expect(variableType('color')).toBe('COLOR')
    expect(variableType('dimension')).toBe('FLOAT')
    expect(variableType('fontFamily')).toBe('STRING')
    expect(variableType('cubicBezier')).toBeUndefined()
  })

  test('names a variable with slashes, as Figma groups it', () => {
    expect(figmaName('color.accent.solid')).toBe('color/accent/solid')
  })

  test('converts raw values', () => {
    const token = (type: string, value: unknown): ResolvedToken => ({
      id: 'x',
      $type: type,
      $value: value,
    })
    expect(rawValue(token('dimension', rem(2)))).toEqual({
      type: 'FLOAT',
      value: 32,
    })
    expect(rawValue(token('number', 0.5))).toEqual({
      type: 'FLOAT',
      value: 0.5,
    })
    expect(rawValue(token('fontWeight', 500))).toEqual({
      type: 'FLOAT',
      value: 500,
    })
    expect(rawValue(token('duration', { value: 1, unit: 's' }))).toEqual({
      type: 'FLOAT',
      value: 1000,
    })
    expect(rawValue(token('fontFamily', ['Inter']))).toEqual({
      type: 'STRING',
      value: 'Inter',
    })
    expect(rawValue(token('color', oklch(1, 0, 0))).type).toBe('COLOR')
    expect(() => rawValue(token('cubicBezier', [0, 0, 1, 1]))).toThrow(
      'cubicBezier',
    )
  })

  test('has no variable for a length in em', () => {
    const token = ($value: unknown): ResolvedToken => ({
      id: 'letter-spacing.tight',
      $type: 'dimension',
      $value,
    })
    expect(isRelative(token({ value: -0.01, unit: 'em' }))).toBe(true)
    expect(isRelative(token(rem(1)))).toBe(false)
    expect(() => rawValue(token({ value: 1, unit: 'em' }))).toThrow('unit: em')
  })

  test('aliases the token referenced directly, not the end of the chain', () => {
    const token: ResolvedToken = {
      id: 'button.height.md',
      $type: 'dimension',
      $value: rem(2.5),
      aliasOf: 'size.10',
      aliasChain: ['control.height.md', 'size.10'],
    }
    expect(figmaValue(token, () => true)).toEqual({
      type: 'ALIAS',
      id: 'control.height.md',
    })
    expect(figmaValue(token, () => false)).toEqual({
      type: 'FLOAT',
      value: 40,
    })
  })
})

describe('textStyle', () => {
  const label: ResolvedToken = {
    id: 'typography.label.md',
    $type: 'typography',
    $description: 'Labels.',
    $value: {
      fontFamily: ['Geist Mono', 'monospace'],
      fontSize: rem(0.6875),
      fontWeight: 500,
      lineHeight: 1.35,
      letterSpacing: { value: 0.09, unit: 'em' },
      textTransform: 'uppercase',
    },
    partialAliasOf: {
      fontFamily: 'font-family.label',
      fontSize: 'font-size.2xs',
      fontWeight: 'font-weight.medium',
      letterSpacing: 'letter-spacing.wider',
    },
  }

  test('binds every field to the token it aliases', () => {
    expect(textStyle(label)).toEqual({
      id: 'typography.label.md',
      name: 'label/md',
      description: 'Labels.',
      fontFamily: { variable: 'font-family.label', value: 'Geist Mono' },
      fontSize: { variable: 'font-size.2xs', value: 11 },
      fontWeight: { variable: 'font-weight.medium', value: 500 },
      letterSpacing: 0.09,
      lineHeight: 1.35,
      textCase: 'UPPER',
    })
  })

  test('keeps raw values without aliases', () => {
    const style = textStyle({
      ...label,
      partialAliasOf: undefined,
      $value: { ...(label.$value as object), letterSpacing: undefined },
    })
    expect(style.fontSize).toEqual({ variable: undefined, value: 11 })
    expect(style.letterSpacing).toBe(0)
  })

  test('rejects a letter spacing that does not follow the text', () => {
    expect(() =>
      textStyle({
        ...label,
        $value: { ...(label.$value as object), letterSpacing: rem(0.0625) },
      }),
    ).toThrow('must be in em')
  })

  test('rejects a line height with a unit', () => {
    expect(() =>
      textStyle({
        ...label,
        $value: { ...(label.$value as object), lineHeight: rem(1) },
      }),
    ).toThrow('line height')
  })
})

describe('effectStyle', () => {
  const shadow = (alpha: number, y = 4): ResolvedToken => ({
    id: 'shadow.md',
    $type: 'shadow',
    $value: [
      {
        color: oklch(0, 0, 0, alpha),
        offsetX: px(0),
        offsetY: px(y),
        blur: px(6),
        spread: px(-1),
        inset: false,
      },
    ],
  })

  test('binds the color of each layer to a variable with a value per mode', () => {
    const { style, variables } = effectStyle('Theme', {
      light: shadow(0.1),
      dark: shadow(0.45),
    })
    expect(style).toEqual({
      id: 'shadow.md',
      name: 'shadow/md',
      description: '',
      layers: [
        {
          color: shadowColorId('shadow.md', 0),
          offsetX: 0,
          offsetY: 4,
          blur: 6,
          spread: -1,
          inset: false,
        },
      ],
    })
    expect(variables).toHaveLength(1)
    expect(variables[0]?.name).toBe('shadow/md/layer-1/color')
    expect(variables[0]?.values.dark).toEqual({
      type: 'COLOR',
      value: { r: 0, g: 0, b: 0, a: 0.45 },
    })
  })

  test('keeps the color a layer reads from the theme as an alias', () => {
    const themed = (id: string) => ({
      ...shadow(0.1),
      partialAliasOf: [{ color: id }],
    })
    const { variables } = effectStyle(
      'Scheme',
      { light: themed('palette.shadow.light.key'), dark: themed('unknown') },
      (id) => id === 'palette.shadow.light.key',
    )
    expect(variables[0]?.values.light).toEqual({
      type: 'ALIAS',
      id: 'palette.shadow.light.key',
    })
    expect(variables[0]?.values.dark?.type).toBe('COLOR')
  })

  test('rejects a geometry that changes with the mode', () => {
    expect(() =>
      effectStyle('Theme', { light: shadow(0.1), dark: shadow(0.1, 8) }),
    ).toThrow('geometry')
  })

  test('needs at least one mode', () => {
    expect(() => effectStyle('Theme', {})).toThrow()
  })
})
