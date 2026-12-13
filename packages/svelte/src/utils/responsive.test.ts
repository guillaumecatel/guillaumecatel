import { describe, expect, test } from 'bun:test'

import {
  mergeVariables,
  overrideAxis,
  type ResponsiveClasses,
  type ResponsiveVariable,
  responsive,
  responsiveVariable,
} from './responsive'

const classes: ResponsiveClasses<'a' | 'b'> = {
  base: { a: 'x-a', b: 'x-b' },
  sm: { a: 'sm:x-a', b: 'sm:x-b' },
  md: { a: 'md:x-a', b: 'md:x-b' },
  lg: { a: 'lg:x-a', b: 'lg:x-b' },
  xl: { a: 'xl:x-a', b: 'xl:x-b' },
  '2xl': { a: '2xl:x-a', b: '2xl:x-b' },
}

describe('responsive', () => {
  test('resolves a single value at the base', () => {
    expect(responsive('b', classes)).toBe('x-b')
  })

  test('resolves one class per breakpoint, in order', () => {
    expect(responsive({ lg: 'b', base: 'a', sm: 'b' }, classes)).toBe(
      'x-a sm:x-b lg:x-b',
    )
  })

  test('uses the fallback without a base value', () => {
    expect(responsive(undefined, classes, 'a')).toBe('x-a')
    expect(responsive({ md: 'b' }, classes, 'a')).toBe('x-a md:x-b')
  })

  test('returns nothing without a value nor a fallback', () => {
    expect(responsive(undefined, classes)).toBe('')
    expect(responsive({ md: 'b' }, classes)).toBe('md:x-b')
  })
})

const gap: ResponsiveVariable = {
  base: 'gap-(--g)',
  sm: 'sm:gap-(--g-sm)',
  md: 'md:gap-(--g-md)',
  lg: 'lg:gap-(--g-lg)',
  xl: 'xl:gap-(--g-xl)',
  '2xl': '2xl:gap-(--g-2xl)',
}
const space = (value: string) => `var(--ds-space-${value})`

describe('responsiveVariable', () => {
  test('sets the base variable of a single value', () => {
    expect(responsiveVariable('md', '--g', gap, space)).toEqual({
      classes: ['gap-(--g)'],
      style: ['--g: var(--ds-space-md)'],
    })
  })

  test('sets one variable per breakpoint, in order', () => {
    expect(
      responsiveVariable({ lg: 'xl', base: 'sm' }, '--g', gap, space),
    ).toEqual({
      classes: ['gap-(--g)', 'lg:gap-(--g-lg)'],
      style: ['--g: var(--ds-space-sm)', '--g-lg: var(--ds-space-xl)'],
    })
  })

  test('sets nothing without a value', () => {
    expect(responsiveVariable(undefined, '--g', gap, space)).toEqual({
      classes: [],
      style: [],
    })
  })
})

describe('mergeVariables', () => {
  test('joins classes and declarations', () => {
    expect(
      mergeVariables(
        responsiveVariable('md', '--g', gap, space),
        responsiveVariable({ md: 2 }, '--c', gap, String),
      ),
    ).toEqual({
      classes: 'gap-(--g) md:gap-(--g-md)',
      style: '--g: var(--ds-space-md); --c-md: 2',
    })
  })

  test('leaves the style out when nothing is set', () => {
    expect(mergeVariables()).toEqual({ classes: '', style: undefined })
  })
})

describe('overrideAxis', () => {
  test('keeps one value when the other is missing', () => {
    expect(overrideAxis('md', undefined)).toBe('md')
    expect(overrideAxis(undefined, 'lg')).toBe('lg')
  })

  test('lets the side win from the breakpoint it is set at', () => {
    expect(overrideAxis({ base: 'sm', lg: '2xl' }, { md: '3xl' })).toEqual({
      base: 'sm',
      md: '3xl',
    })
  })

  test('falls back to the general value below the side', () => {
    expect(overrideAxis({ base: 'sm', md: 'lg' }, { lg: 'xl' })).toEqual({
      base: 'sm',
      md: 'lg',
      lg: 'xl',
    })
  })
})
