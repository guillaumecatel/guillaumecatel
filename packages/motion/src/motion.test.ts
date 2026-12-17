import { afterEach, describe, expect, mock, test } from 'bun:test'

import { attach } from './attach'
import { resolveEntrance, translation } from './entrance'
import { still } from './motion'
import { parseBezier, parseTime } from './tokens'
import { isMixed, linesOf, wordsOf } from './words'

/** An element whose styles are these, as the browser computes them. */
const styled = (variables: Record<string, string>, direction = 'ltr') => {
  globalThis.getComputedStyle = (() => ({
    direction,
    getPropertyValue: (name: string) => variables[name] ?? '',
  })) as unknown as typeof getComputedStyle
  return { querySelectorAll: () => ['a', 'b'] } as unknown as HTMLElement
}
const { getComputedStyle } = globalThis
afterEach(() => {
  globalThis.getComputedStyle = getComputedStyle
})

describe('tokens', () => {
  test('times in milliseconds or seconds, 0 without one', () => {
    expect(parseTime('240ms')).toBe(240)
    expect(parseTime('.24s')).toBe(240)
    expect(parseTime('0ms')).toBe(0)
    expect(parseTime('')).toBe(0)
  })

  test('curves, linear without one', () => {
    expect(parseBezier('cubic-bezier(0.34, 1.32, 0.64, 1)')).toEqual([
      0.34, 1.32, 0.64, 1,
    ])
    expect(parseBezier('cubic-bezier(.3,0,1,0)')).toEqual([0.3, 0, 1, 0])
    expect(parseBezier('')).toEqual([0, 0, 1, 1])
  })
})

describe('entrance', () => {
  test('comes from each side, in the unit of the token', () => {
    expect(translation('bottom', '1rem', 'ltr')).toEqual([
      '0rem 1rem',
      '0rem 0rem',
    ])
    expect(translation('top', '8px', 'ltr')[0]).toBe('0px -8px')
  })

  test('start and end follow the text direction', () => {
    expect(translation('start', '1rem', 'ltr')[0]).toBe('-1rem 0rem')
    expect(translation('end', '1rem', 'ltr')[0]).toBe('1rem 0rem')
    expect(translation('start', '1rem', 'rtl')[0]).toBe('1rem 0rem')
    expect(translation('end', '1rem', 'rtl')[0]).toBe('-1rem 0rem')
  })

  test('reads its tokens', () => {
    const root = styled({
      '--ds-duration-slow': '240ms',
      '--ds-duration-fast': '100ms',
      '--ds-easing-decelerate': 'cubic-bezier(0, 0, 0, 1)',
      '--ds-space-md': '1rem',
    })
    const entrance = resolveEntrance(root, { targets: 'li', stagger: 'fast' })
    expect(resolveEntrance(root, { targets: [root] }).elements).toEqual([root])
    expect(entrance.elements).toHaveLength(2)
    expect(entrance.duration).toBe(240)
    expect(entrance.bezier).toEqual([0, 0, 0, 1])
    expect(entrance.delay(null, 2)).toBe(200)
    expect(entrance.styles).toEqual({
      opacity: [0, 1],
      translate: ['0rem 1rem', '0rem 0rem'],
    })
  })

  test('without a side, only fades the root', () => {
    const root = styled({})
    const entrance = resolveEntrance(root, { from: 'none' })
    expect(entrance.elements).toEqual([root])
    expect(entrance.duration).toBe(0)
    expect(entrance.styles).toEqual({ opacity: [0, 1] })
  })
})

describe('text', () => {
  test('words keep their punctuation and their no-break spaces', () => {
    expect(wordsOf('Déjà là\u00a0? Oui.')).toEqual([
      'Déjà',
      ' ',
      'là\u00a0?',
      ' ',
      'Oui.',
    ])
  })

  test('only words of the other direction keep a text whole', () => {
    expect(isMixed('A title, 2026', 'ltr')).toBe(false)
    expect(isMixed('عنوان 2026', 'rtl')).toBe(false)
    expect(isMixed('عنوان Tonal', 'rtl')).toBe(true)
    expect(isMixed('Title عنوان', 'ltr')).toBe(true)
  })

  test('lines, with words of several sizes', () => {
    const box = (top: number, height = 20) => ({ top, height })
    expect(
      linesOf([box(0), box(4, 12), box(20), box(22, 16), box(40)]),
    ).toEqual([0, 0, 1, 1, 2])
    expect(linesOf([])).toEqual([])
  })
})

test('a still motion is already over', async () => {
  const motion = still()
  motion.play()
  motion.pause()
  motion.revert()
  expect(await motion.finished).toBeUndefined()
})

test('attach creates the animation with the element and reverts it', () => {
  const revert = mock()
  const create = mock((_: HTMLElement, _options: { from: string }) => ({
    ...still(),
    revert,
  }))
  const element = {} as HTMLElement
  const detach = attach(create, { from: 'top' })(element)
  expect(create).toHaveBeenCalledWith(element, { from: 'top' })
  expect(revert).not.toHaveBeenCalled()
  detach()
  expect(revert).toHaveBeenCalledTimes(1)
})
