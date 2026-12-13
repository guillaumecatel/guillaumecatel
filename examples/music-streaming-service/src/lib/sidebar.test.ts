import { describe, expect, test } from 'bun:test'

import {
  DEFAULT_SIDEBAR,
  isCollapsed,
  parseFolded,
  parseSidebar,
  resized,
  SIDEBAR,
  serializeFolded,
  serializeSidebar,
  toggled,
} from './sidebar'

describe('parseSidebar', () => {
  test('falls back to the default width', () => {
    expect(parseSidebar(undefined)).toEqual(DEFAULT_SIDEBAR)
    expect(parseSidebar('wide')).toEqual(DEFAULT_SIDEBAR)
    expect(parseSidebar('18')).toEqual(DEFAULT_SIDEBAR)
  })

  test('reads back what it serializes', () => {
    const state = { size: SIDEBAR.collapsed, expanded: 24 }
    expect(parseSidebar(serializeSidebar(state))).toEqual(state)
  })

  test('keeps the widths within the bounds', () => {
    expect(parseSidebar('100,2')).toEqual({
      size: SIDEBAR.max,
      expanded: SIDEBAR.min,
    })
    expect(parseSidebar('1,20')).toEqual({
      size: SIDEBAR.collapsed,
      expanded: 20,
    })
  })
})

describe('toggled', () => {
  test('collapses, then opens back to the last width', () => {
    const collapsed = toggled({ size: 24, expanded: 24 })
    expect(isCollapsed(collapsed)).toBe(true)
    expect(toggled(collapsed)).toEqual({ size: 24, expanded: 24 })
  })
})

describe('resized', () => {
  test('remembers an open width, not a collapsed one', () => {
    expect(resized(DEFAULT_SIDEBAR, 26)).toEqual({ size: 26, expanded: 26 })
    expect(resized({ size: 26, expanded: 26 }, SIDEBAR.collapsed)).toEqual({
      size: SIDEBAR.collapsed,
      expanded: 26,
    })
  })
})

describe('parseFolded', () => {
  test('keeps known groups once', () => {
    expect(parseFolded(undefined)).toEqual([])
    expect(parseFolded('album,shows,album,artist')).toEqual(['album', 'artist'])
  })

  test('reads back what it serializes', () => {
    expect(parseFolded(serializeFolded(['playlist']))).toEqual(['playlist'])
  })
})
