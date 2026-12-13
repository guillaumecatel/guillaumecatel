import { describe, expect, test } from 'bun:test'

import type { FigmaVariable } from '@guillaumecatel/design-tokens/figma'

import { fontIndex, styleForWeight } from './fonts'
import { scopesOf } from './scopes'
import { combinations, reactions, variantName } from './variants'

describe('combinations', () => {
  test('lists every combination, the first axis varying slowest', () => {
    expect(combinations({ size: ['sm', 'md'], tone: ['a', 'b'] })).toEqual([
      { size: 'sm', tone: 'a' },
      { size: 'sm', tone: 'b' },
      { size: 'md', tone: 'a' },
      { size: 'md', tone: 'b' },
    ])
  })

  test('names a variant the way Figma reads it', () => {
    expect(variantName({ variant: 'solid', size: 'md' })).toBe(
      'variant=solid, size=md',
    )
  })
})

describe('reactions', () => {
  const all = combinations({
    checked: ['false', 'true'],
    state: ['default', 'disabled'],
  })

  test('links each matching variant to the variant with the new values', () => {
    expect(
      reactions(all, [
        {
          trigger: 'ON_CLICK',
          when: { checked: 'false', state: 'default' },
          set: { checked: 'true' },
        },
        {
          trigger: 'ON_CLICK',
          when: { checked: 'true', state: 'default' },
          set: { checked: 'false' },
        },
      ]),
    ).toEqual([
      { from: 0, to: 2, trigger: 'ON_CLICK' },
      { from: 2, to: 0, trigger: 'ON_CLICK' },
    ])
  })

  test('skips missing and identical targets', () => {
    expect(
      reactions(all, [
        {
          trigger: 'ON_HOVER',
          when: { state: 'default' },
          set: { state: 'hover' },
        },
        { trigger: 'ON_PRESS', when: {}, set: {} },
      ]),
    ).toEqual([])
  })
})

describe('styleForWeight', () => {
  const styles = ['Light', 'Regular', 'Medium', 'Bold', 'Black', 'Italic']

  test('finds the style of a weight', () => {
    expect(styleForWeight(500, styles)).toBe('Medium')
    expect(styleForWeight(700, styles)).toBe('Bold')
  })

  test('matches spellings that vary by foundry', () => {
    expect(styleForWeight(600, ['Regular', 'Semi Bold'])).toBe('Semi Bold')
    expect(styleForWeight(600, ['Regular', 'SemiBold'])).toBe('SemiBold')
  })

  test('falls back to the closest weight, heavier first', () => {
    expect(styleForWeight(600, styles)).toBe('Bold')
    expect(styleForWeight(400, ['Light', 'Medium'])).toBe('Medium')
  })

  test('ignores italics and falls back to any upright style', () => {
    expect(styleForWeight(500, ['Medium Italic', 'Display'])).toBe('Display')
    expect(styleForWeight(500, [])).toBeUndefined()
  })

  test('indexes the available fonts by family', () => {
    const index = fontIndex([
      { fontName: { family: 'Inter', style: 'Regular' } },
      { fontName: { family: 'Inter', style: 'Bold' } },
    ])
    expect(index.get('Inter')).toEqual(['Regular', 'Bold'])
  })
})

describe('scopesOf', () => {
  const variable = (
    id: string,
    type: FigmaVariable['type'],
    tokenType = 'dimension',
  ): FigmaVariable => ({
    id,
    name: id.replaceAll('.', '/'),
    collection: 'Components',
    type,
    tokenType,
    description: '',
    values: {},
  })

  test('hides the primitives from the pickers', () => {
    expect(scopesOf(variable('palette.red.500', 'COLOR'), true)).toEqual([])
  })

  test('scopes colors to fills, strokes and effects', () => {
    expect(scopesOf(variable('color.accent.solid', 'COLOR'), false)).toEqual([
      'ALL_FILLS',
      'STROKE_COLOR',
      'EFFECT_COLOR',
    ])
    expect(
      scopesOf(variable('shadow.md.layer-1.color', 'COLOR'), false),
    ).toEqual(['EFFECT_COLOR'])
  })

  test('scopes dimensions by their role', () => {
    const scope = (id: string) => scopesOf(variable(id, 'FLOAT'), false)
    expect(scope('button.radius')).toEqual(['CORNER_RADIUS'])
    expect(scope('title.size.lg')).toEqual(['FONT_SIZE'])
    expect(scope('title.weight')).toEqual(['FONT_WEIGHT'])
    expect(scope('date-picker.cell-radius')).toEqual(['CORNER_RADIUS'])
    expect(scope('button.border-width')).toEqual(['STROKE_FLOAT'])
    expect(scope('spinner.thickness.md')).toEqual(['STROKE_FLOAT'])
    expect(scope('font-size.md')).toEqual(['FONT_SIZE'])
    expect(scope('opacity.disabled')).toEqual(['OPACITY'])
    expect(scope('button.padding-x.md')).toEqual(['GAP'])
    expect(scope('button.gap.md')).toEqual(['GAP'])
    expect(scope('space.md')).toEqual(['GAP'])
    expect(scope('button.height.md')).toEqual(['WIDTH_HEIGHT'])
    expect(scope('duration.fast')).toEqual([])
    expect(scope('motion.fast')).toEqual([])
    expect(scope('focus-ring.width')).toEqual(['STROKE_FLOAT'])
    expect(scope('rhythm.compact.padding-x.md')).toEqual(['GAP'])
  })

  test('scopes font families to text', () => {
    expect(
      scopesOf(variable('font-family.sans', 'STRING', 'fontFamily'), false),
    ).toEqual(['FONT_FAMILY'])
  })
})
