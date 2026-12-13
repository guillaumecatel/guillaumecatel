import { describe, expect, test } from 'bun:test'

import {
  DEMO_MEMBER,
  type Member,
  NOTIFICATIONS,
  parseMember,
  parseRead,
  serializeMember,
  serializeRead,
} from './account'

describe('parseRead', () => {
  test('reads nothing from no cookie', () => {
    expect(parseRead(undefined)).toEqual([])
    expect(parseRead('')).toEqual([])
  })

  test('keeps known ids once, drops the others', () => {
    expect(parseRead('new-release,unknown,new-release')).toEqual([
      'new-release',
    ])
  })

  test('reads back what it serializes', () => {
    expect(parseRead(serializeRead(NOTIFICATIONS))).toEqual([...NOTIFICATIONS])
  })
})

describe('parseMember', () => {
  test('falls back to the demo member', () => {
    expect(parseMember(undefined)).toEqual(DEMO_MEMBER)
    expect(parseMember('{oops')).toEqual(DEMO_MEMBER)
    expect(parseMember('{"name":"","email":"a@b.c"}')).toEqual(DEMO_MEMBER)
  })

  test('reads back what it serializes, without an unknown provider', () => {
    const member = { name: 'Sam', email: 'sam@tonal.fm', provider: 'github' }
    expect(parseMember(serializeMember(member as Member))).toEqual(
      member as Member,
    )
    expect(
      parseMember(JSON.stringify({ ...member, provider: 'myspace' })),
    ).toEqual({ name: 'Sam', email: 'sam@tonal.fm' })
  })
})
