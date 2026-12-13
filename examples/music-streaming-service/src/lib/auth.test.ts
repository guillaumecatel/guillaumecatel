import { describe, expect, test } from 'bun:test'

import {
  initials,
  isValid,
  nameFromEmail,
  safeRedirect,
  validateLogIn,
  validateNewPassword,
  validateResetRequest,
  validateSignUp,
  withRedirect,
} from './auth'

describe('validateLogIn', () => {
  test('asks for both fields', () => {
    expect(validateLogIn({ email: ' ', password: '' })).toEqual({
      email: 'required',
      password: 'required',
    })
  })

  test('rejects an address without a domain', () => {
    expect(validateLogIn({ email: 'jade@', password: 'x' })).toEqual({
      email: 'email_invalid',
    })
  })

  test('leaves the length of the password to the server', () => {
    expect(
      isValid(validateLogIn({ email: 'jade@tonal.fm', password: 'x' })),
    ).toBe(true)
  })
})

describe('validateSignUp', () => {
  const valid = {
    name: 'Jade',
    email: 'jade@tonal.fm',
    password: 'longenough',
    terms: true,
  }

  test('accepts a complete form', () => {
    expect(validateSignUp(valid)).toEqual({})
  })

  test('asks for a long password and the terms', () => {
    expect(
      validateSignUp({ ...valid, password: 'short', terms: false }),
    ).toEqual({ password: 'password_short', terms: 'terms_required' })
  })

  test('asks for a name', () => {
    expect(validateSignUp({ ...valid, name: '  ' })).toEqual({
      name: 'required',
    })
  })
})

describe('validateResetRequest', () => {
  test('asks for a valid address', () => {
    expect(validateResetRequest({ email: 'nope' })).toEqual({
      email: 'email_invalid',
    })
  })
})

describe('validateNewPassword', () => {
  test('asks for the same password twice', () => {
    expect(
      validateNewPassword({ password: 'longenough', confirm: 'different' }),
    ).toEqual({ confirm: 'passwords_differ' })
  })

  test('asks for the confirmation', () => {
    expect(
      validateNewPassword({ password: 'longenough', confirm: '' }),
    ).toEqual({ confirm: 'required' })
  })
})

describe('safeRedirect', () => {
  test('keeps a path of the app', () => {
    expect(safeRedirect('/fr/album/1?x=1')).toBe('/fr/album/1?x=1')
  })

  test('goes home instead of another site', () => {
    for (const value of [
      null,
      undefined,
      '',
      'https://evil.example',
      '//evil.example',
      '/\\evil.example',
    ]) {
      expect(safeRedirect(value)).toBe('/')
    }
  })

  test('falls back to the given home page', () => {
    expect(safeRedirect(null, '/fr')).toBe('/fr')
  })
})

describe('withRedirect', () => {
  test('adds the page to come back to', () => {
    expect(withRedirect('/login', '/album/1')).toBe(
      '/login?redirect=%2Falbum%2F1',
    )
  })

  test('adds nothing for the home page', () => {
    expect(withRedirect('/login', '/')).toBe('/login')
  })
})

describe('nameFromEmail', () => {
  test('capitalizes the parts of the address', () => {
    expect(nameFromEmail('jade.carter@tonal.fm')).toBe('Jade Carter')
    expect(nameFromEmail('sam_rivera+music@tonal.fm')).toBe('Sam Rivera Music')
  })
})

describe('initials', () => {
  test('keeps two at most', () => {
    expect(initials('jade ann carter')).toBe('JA')
    expect(initials('Nova')).toBe('N')
  })
})
