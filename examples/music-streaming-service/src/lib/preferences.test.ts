import { describe, expect, test } from 'bun:test'

import {
  DEFAULT_PREFERENCES,
  parsePreferences,
  preferenceAttributes,
  serializePreferences,
} from './preferences'

describe('preferences', () => {
  test('no cookie: the defaults', () => {
    expect(parsePreferences(undefined)).toEqual(DEFAULT_PREFERENCES)
  })

  test('round trip, only what differs is written', () => {
    const preferences = {
      ...DEFAULT_PREFERENCES,
      mode: 'dark',
      density: 'compact',
    } as const
    expect(serializePreferences(preferences)).toBe('mode:dark,density:compact')
    expect(parsePreferences(serializePreferences(preferences))).toEqual(
      preferences,
    )
    expect(serializePreferences(DEFAULT_PREFERENCES)).toBe('')
  })

  test('drops unknown names and values', () => {
    expect(
      parsePreferences('mode:pink,size:xl,theme:cherry-blossom,motion'),
    ).toEqual({
      ...DEFAULT_PREFERENCES,
      theme: 'cherry-blossom',
    })
  })

  test('the defaults set no attribute', () => {
    expect(preferenceAttributes(DEFAULT_PREFERENCES)).toEqual({
      'data-theme': undefined,
      'data-mode': undefined,
      'data-contrast': undefined,
      'data-density': undefined,
      'data-motion': undefined,
    })
    expect(
      preferenceAttributes({ ...DEFAULT_PREFERENCES, motion: 'reduced' })[
        'data-motion'
      ],
    ).toBe('reduced')
  })

  test('mode and contrast are independent', () => {
    expect(
      preferenceAttributes({ ...DEFAULT_PREFERENCES, contrast: 'high' }),
    ).toMatchObject({ 'data-mode': undefined, 'data-contrast': 'high' })
  })
})
