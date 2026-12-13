/**
 * The forms of the demo account (log in, sign up, reset the password): their
 * rules, shared by the browser, which shows the errors as the member types,
 * and the server, which checks them again (`src/actions`). An error is a
 * code: each side words it in the page's language.
 */

/** The services a member can sign in with, in the order of their buttons. */
export const PROVIDERS = ['google', 'apple', 'github', 'microsoft'] as const

export type Provider = (typeof PROVIDERS)[number]

/** Brand names: the same in every language. */
export const PROVIDER_NAMES: Record<Provider, string> = {
  google: 'Google',
  apple: 'Apple',
  github: 'GitHub',
  microsoft: 'Microsoft',
}

export const MIN_PASSWORD_LENGTH = 8

export type FieldError =
  | 'required'
  | 'email_invalid'
  | 'password_short'
  | 'passwords_differ'
  | 'terms_required'

/** The error of each field that has one. */
export type Errors<Field extends string> = Partial<Record<Field, FieldError>>

export interface LogInValues {
  email: string
  password: string
}

export interface SignUpValues {
  name: string
  email: string
  password: string
  terms: boolean
}

export interface ResetRequestValues {
  email: string
}

export interface NewPasswordValues {
  password: string
  confirm: string
}

/** Something, an `@`, something, a dot, something: the server would check the rest by mail. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const emailError = (email: string): FieldError | undefined => {
  if (!email.trim()) return 'required'
  if (!EMAIL.test(email.trim())) return 'email_invalid'
  return undefined
}

const newPasswordError = (password: string): FieldError | undefined => {
  if (!password) return 'required'
  if (password.length < MIN_PASSWORD_LENGTH) return 'password_short'
  return undefined
}

/** Leaves out the fields without an error. */
const compact = <Field extends string>(
  errors: Record<Field, FieldError | undefined>,
): Errors<Field> =>
  Object.fromEntries(
    Object.entries(errors).filter(([, error]) => error !== undefined),
  ) as Errors<Field>

export const validateLogIn = ({ email, password }: LogInValues) =>
  compact({
    email: emailError(email),
    // Its length is the server's business: it says "incorrect", not "short".
    password: password ? undefined : ('required' as const),
  })

export const validateSignUp = ({
  name,
  email,
  password,
  terms,
}: SignUpValues) =>
  compact({
    name: name.trim() ? undefined : ('required' as const),
    email: emailError(email),
    password: newPasswordError(password),
    terms: terms ? undefined : ('terms_required' as const),
  })

export const validateResetRequest = ({ email }: ResetRequestValues) =>
  compact({ email: emailError(email) })

export const validateNewPassword = ({ password, confirm }: NewPasswordValues) =>
  compact({
    password: newPasswordError(password),
    confirm: confirm
      ? confirm === password
        ? undefined
        : ('passwords_differ' as const)
      : ('required' as const),
  })

export const isValid = (errors: Errors<string>) =>
  Object.keys(errors).length === 0

/**
 * Where to go once signed in: a path of the app (`?redirect=`), never
 * another site (`//evil.example`, `/\evil.example`, `https://…`). Without
 * one, `fallback`: the home page, in the page's language.
 */
export const safeRedirect = (
  value: string | null | undefined,
  fallback = '/',
) => (value?.startsWith('/') && !/^\/[/\\]/.test(value) ? value : fallback)

/** The address of a form page that comes back to `redirect` once done. */
export const withRedirect = (page: string, redirect: string) =>
  redirect === '/'
    ? page
    : `${page}?${new URLSearchParams({ redirect }).toString()}`

/** A name from an address: `jade.carter@…` is Jade Carter. */
export const nameFromEmail = (email: string) =>
  (email.split('@')[0] ?? '')
    .split(/[._+-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ') || email

/** Up to two initials, for the avatar. */
export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
