import { describe, expect, test } from 'bun:test'

import { excerpt, steps } from './check'

describe('excerpt', () => {
  test('keeps a short output whole', () => {
    expect(excerpt('\none\ntwo\n', 'a.log', 2)).toBe('one\ntwo')
  })

  test('keeps the end of a long one, and says where the rest is', () => {
    expect(excerpt('one\ntwo\nthree', 'a.log', 2)).toBe(
      '… 1 lines above, in a.log\ntwo\nthree',
    )
  })
})

test('the stories only run when asked', () => {
  expect(steps(false).tests).toContain('--filter=!@guillaumecatel/storybook')
  expect(steps(true).tests).not.toContain('--filter')
})
