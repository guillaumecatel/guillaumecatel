/**
 * The demo account's server: it signs in whoever fills a form correctly and
 * keeps no account. Each action checks its form again (`#/lib/auth`), waits a
 * moment as a real server would, and writes the account's cookies
 * (`#/lib/account`), which the header reads.
 *
 * A form's errors come back as codes, in `data`: the browser words them in
 * the page's language (an action is called at `/_actions/…`, without one).
 */
import { type ActionAPIContext, defineAction } from 'astro:actions'
import { z } from 'astro/zod'

import { sleep } from '#/helpers'
import {
  DEMO_MEMBER,
  MAX_AGE,
  MEMBER_COOKIE,
  type Member,
  SIGNED_OUT_COOKIE,
  serializeMember,
} from '#/lib/account'
import {
  type Errors,
  isValid,
  MIN_PASSWORD_LENGTH,
  nameFromEmail,
  PROVIDERS,
  validateLogIn,
  validateNewPassword,
  validateResetRequest,
  validateSignUp,
} from '#/lib/auth'

/** How long the demo server takes to answer. */
const LATENCY = 600
/** A service's sign-in window takes longer: it opens, then sends back. */
const PROVIDER_LATENCY = 1200

export type FormResult<Field extends string, Data = object> =
  | ({ ok: true } & Data)
  | { ok: false; errors: Errors<Field>; error?: 'credentials' }

const invalid = <Field extends string>(errors: Errors<Field>) =>
  ({ ok: false, errors }) as const

const signIn = (context: ActionAPIContext, member: Member) => {
  context.cookies.delete(SIGNED_OUT_COOKIE, { path: '/' })
  context.cookies.set(MEMBER_COOKIE, serializeMember(member), {
    path: '/',
    maxAge: MAX_AGE,
    sameSite: 'lax',
    httpOnly: true,
  })
}

const email = z.string().max(320)
const password = z.string().max(1024)

export const server = {
  logIn: defineAction({
    input: z.object({ email, password }),
    handler: async (
      input,
      context,
    ): Promise<FormResult<'email' | 'password', { name: string }>> => {
      await sleep(LATENCY)
      const errors = validateLogIn(input)
      if (!isValid(errors)) return invalid(errors)
      // The demo's only rule: a password long enough opens any account.
      if (input.password.length < MIN_PASSWORD_LENGTH) {
        return { ok: false, errors: {}, error: 'credentials' }
      }
      const member = {
        name: nameFromEmail(input.email.trim()),
        email: input.email.trim(),
      }
      signIn(context, member)
      return { ok: true, name: member.name }
    },
  }),

  signUp: defineAction({
    input: z.object({
      name: z.string().max(100),
      email,
      password,
      terms: z.boolean(),
    }),
    handler: async (
      input,
      context,
    ): Promise<
      FormResult<'name' | 'email' | 'password' | 'terms', { name: string }>
    > => {
      await sleep(LATENCY)
      const errors = validateSignUp(input)
      if (!isValid(errors)) return invalid(errors)
      const member = { name: input.name.trim(), email: input.email.trim() }
      signIn(context, member)
      return { ok: true, name: member.name }
    },
  }),

  /** Signs in with a service, as if its window had sent back its member. */
  signInWith: defineAction({
    input: z.object({ provider: z.enum(PROVIDERS) }),
    handler: async ({ provider }, context) => {
      await sleep(PROVIDER_LATENCY)
      // The service's account is the demo member's.
      signIn(context, { ...DEMO_MEMBER, provider })
      return { name: DEMO_MEMBER.name }
    },
  }),

  signOut: defineAction({
    handler: (_input, context) => {
      context.cookies.delete(MEMBER_COOKIE, { path: '/' })
      context.cookies.set(SIGNED_OUT_COOKIE, '1', {
        path: '/',
        maxAge: MAX_AGE,
        sameSite: 'lax',
      })
    },
  }),

  /**
   * Would mail a link to reset the password, whether or not an account has
   * this address (saying so would tell who has one). The demo sends its
   * token back instead, so the page links to the next step.
   */
  requestPasswordReset: defineAction({
    input: z.object({ email }),
    handler: async (input): Promise<FormResult<'email', { token: string }>> => {
      await sleep(LATENCY)
      const errors = validateResetRequest(input)
      if (!isValid(errors)) return invalid(errors)
      return { ok: true, token: crypto.randomUUID() }
    },
  }),

  /** Any token works: the demo keeps none. */
  resetPassword: defineAction({
    input: z.object({ token: z.string().min(1), password, confirm: password }),
    handler: async (input): Promise<FormResult<'password' | 'confirm'>> => {
      await sleep(LATENCY)
      const errors = validateNewPassword(input)
      if (!isValid(errors)) return invalid(errors)
      return { ok: true }
    },
  }),
}
