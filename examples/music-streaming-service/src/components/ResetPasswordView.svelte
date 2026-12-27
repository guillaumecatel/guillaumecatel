<script lang="ts">
  import { actions } from 'astro:actions'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as Spinner from '@guillaumecatel/svelte/components/spinner'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import AppLocale from '#/components/AppLocale.svelte'
  import {
    type Errors,
    isValid,
    MIN_PASSWORD_LENGTH,
    validateNewPassword,
    validateResetRequest,
    withRedirect,
  } from '#/lib/auth'
  import { errorMessage, focusFirstError } from '#/lib/sign-in'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import AuthCard from './AuthCard.svelte'
  import PasswordField from './PasswordField.svelte'
  import TextField from './TextField.svelte'

  /**
   * Both steps of a reset: the address to mail a link to, then, from that
   * link (`?token=`), the new password. The demo mails nothing: once asked,
   * the page offers the link itself.
   */

  interface Props {
    /** From the mailed link: the second step. */
    token?: string
    /** The page to go back to once logged in again, localized. */
    redirect: string
  }

  const { token, redirect }: Props = $props()

  const logIn = $derived(withRedirect(localizeHref('/login'), redirect))

  let form = $state<HTMLElement | null>(null)
  let submitting = $state(false)
  let sent = $state(false)
  let failed = $state(false)

  // First step.
  let email = $state('')
  /** The link the demo would have mailed. */
  let link = $state<string | null>(null)
  let emailErrors = $state<Errors<'email'>>({})

  // Second step.
  let password = $state('')
  let confirm = $state('')
  let changed = $state(false)
  let passwordErrors = $state<Errors<'password' | 'confirm'>>({})

  const errors = $derived(
    sent
      ? token
        ? { ...passwordErrors, ...validateNewPassword({ password, confirm }) }
        : { ...emailErrors, ...validateResetRequest({ email }) }
      : {},
  ) as Errors<'email' | 'password' | 'confirm'>

  /** Sends the form if it is valid; `false` if it was not sent or failed. */
  const send = async <Result>(
    valid: boolean,
    request: () => Promise<{ data?: Result; error?: unknown }>,
  ) => {
    sent = true
    failed = false
    if (!valid) {
      focusFirstError(form)
      return undefined
    }
    submitting = true
    const { data, error } = await request()
    submitting = false
    failed = Boolean(error)
    return data
  }

  const requestLink = async (event: SubmitEvent) => {
    event.preventDefault()
    emailErrors = {}
    const data = await send(isValid(validateResetRequest({ email })), () =>
      actions.requestPasswordReset({ email }),
    )
    if (!data) return focusFirstError(form)
    if (!data.ok) {
      emailErrors = data.errors
      return focusFirstError(form)
    }
    link = withRedirect(
      `${localizeHref('/reset-password')}?token=${data.token}`,
      redirect,
    )
  }

  const changePassword = async (event: SubmitEvent) => {
    event.preventDefault()
    passwordErrors = {}
    const data = await send(
      isValid(validateNewPassword({ password, confirm })),
      () => actions.resetPassword({ token: token ?? '', password, confirm }),
    )
    if (!data) return focusFirstError(form)
    if (!data.ok) {
      passwordErrors = data.errors
      return focusFirstError(form)
    }
    changed = true
  }
</script>

{#snippet submit(label: string)}
  {#if failed}
    <Text.Root
      tone="danger"
      role="alert"
    >
      {errorMessage('unexpected')}
    </Text.Root>
  {/if}
  <Button.Root
    type="submit"
    disabled={submitting}
    aria-busy={submitting}
  >
    {#if submitting}
      <Spinner.Root
        size="sm"
        tone="current"
        label={m['examples.music-streaming-app.auth.pending']()}
      />
    {/if}
    {label}
  </Button.Root>
{/snippet}

{#snippet backToLogIn()}
  <Link.Root href={logIn}
    >{m['examples.music-streaming-app.auth.back_to_log_in']()}</Link.Root
  >
{/snippet}

<AppLocale>
  {#if changed}
    <AuthCard
      title={m['examples.music-streaming-app.auth.done_title']()}
      description={m['examples.music-streaming-app.auth.done_description']()}
      focus
    >
      <Button.Root href={logIn}
        >{m['examples.music-streaming-app.auth.log_in_submit']()}</Button.Root
      >
    </AuthCard>
  {:else if token}
    <AuthCard
      title={m['examples.music-streaming-app.auth.new_password_title']()}
      description={m[
        'examples.music-streaming-app.auth.new_password_description'
      ]()}
      footer={backToLogIn}
    >
      <form
        bind:this={form}
        novalidate
        onsubmit={changePassword}
      >
        <Stack.Root gap="lg">
          <PasswordField
            label={m['examples.music-streaming-app.auth.new_password']()}
            name="password"
            autocomplete="new-password"
            bind:value={password}
            helper={m['examples.music-streaming-app.auth.password_helper']({
              count: MIN_PASSWORD_LENGTH,
            })}
            error={errors.password && errorMessage(errors.password)}
            disabled={submitting}
          />
          <PasswordField
            label={m['examples.music-streaming-app.auth.confirm_password']()}
            name="confirm"
            autocomplete="new-password"
            bind:value={confirm}
            error={errors.confirm && errorMessage(errors.confirm)}
            disabled={submitting}
          />
          {@render submit(
            m['examples.music-streaming-app.auth.new_password_submit'](),
          )}
        </Stack.Root>
      </form>
    </AuthCard>
  {:else if link}
    <AuthCard
      title={m['examples.music-streaming-app.auth.sent_title']()}
      description={m['examples.music-streaming-app.auth.sent_description']({
        email,
      })}
      footer={backToLogIn}
      focus
    >
      <Button.Root
        href={link}
        variant="outline"
        tone="neutral"
      >
        {m['examples.music-streaming-app.auth.open_link']()}
      </Button.Root>
    </AuthCard>
  {:else}
    <AuthCard
      title={m['examples.music-streaming-app.auth.reset_title']()}
      description={m['examples.music-streaming-app.auth.reset_description']()}
      footer={backToLogIn}
    >
      <form
        bind:this={form}
        novalidate
        onsubmit={requestLink}
      >
        <Stack.Root gap="lg">
          <TextField
            label={m['examples.music-streaming-app.auth.email']()}
            type="email"
            name="email"
            autocomplete="email"
            bind:value={email}
            error={errors.email && errorMessage(errors.email)}
            disabled={submitting}
          />
          {@render submit(
            m['examples.music-streaming-app.auth.reset_submit'](),
          )}
        </Stack.Root>
      </form>
    </AuthCard>
  {/if}
</AppLocale>
