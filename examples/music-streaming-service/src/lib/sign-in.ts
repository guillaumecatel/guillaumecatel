/**
 * The browser's side of the account's forms: their errors in the page's
 * language, and what follows a sign-in.
 */
import { navigate } from 'astro:transitions/client'

import {
  type FieldError,
  MIN_PASSWORD_LENGTH,
  PROVIDER_NAMES,
  type Provider,
} from '#/lib/auth'
import { toaster } from '#/lib/toaster'
import { m } from '#/messages/messages'

/** A form's error, failed field or failed form, as the member reads it. */
export const errorMessage = (
  error: FieldError | 'credentials' | 'unexpected',
): string => {
  switch (error) {
    case 'required':
      return m['examples.music-streaming-app.auth.error_required']()
    case 'email_invalid':
      return m['examples.music-streaming-app.auth.error_email_invalid']()
    case 'password_short':
      return m['examples.music-streaming-app.auth.error_password_short']({
        count: MIN_PASSWORD_LENGTH,
      })
    case 'passwords_differ':
      return m['examples.music-streaming-app.auth.error_passwords_differ']()
    case 'terms_required':
      return m['examples.music-streaming-app.auth.error_terms_required']()
    case 'credentials':
      return m['examples.music-streaming-app.auth.error_credentials']()
    case 'unexpected':
      return m['examples.music-streaming-app.auth.error_unexpected']()
  }
}

/** Focuses the first field with an error, once the page shows them. */
export const focusFirstError = (form: HTMLElement | null) => {
  requestAnimationFrame(() => {
    form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  })
}

/**
 * Leaves the form for the page it came from (`redirect`, already localized),
 * then welcomes the member there: the header renders it signed in.
 */
export const completeSignIn = async (
  name: string,
  redirect: string,
  provider?: Provider,
) => {
  await navigate(redirect, { history: 'replace' })
  toaster.create({
    title: m['examples.music-streaming-app.header.signed_in']({ name }),
    description: provider
      ? m['examples.music-streaming-app.auth.signed_in_with']({
          provider: PROVIDER_NAMES[provider],
        })
      : undefined,
    type: 'info',
  })
}
