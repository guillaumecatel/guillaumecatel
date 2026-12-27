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
    type Provider,
    validateLogIn,
    withRedirect,
  } from '#/lib/auth'
  import { completeSignIn, errorMessage, focusFirstError } from '#/lib/sign-in'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import AuthCard from './AuthCard.svelte'
  import PasswordField from './PasswordField.svelte'
  import ProviderButtons from './ProviderButtons.svelte'
  import TextField from './TextField.svelte'

  interface Props {
    /** The page to go back to once signed in, localized. */
    redirect: string
  }

  const { redirect }: Props = $props()

  let email = $state('')
  let password = $state('')
  let form = $state<HTMLElement | null>(null)
  let submitting = $state(false)
  let provider = $state<Provider | null>(null)
  /** Errors show once the form was sent, then follow the typing. */
  let sent = $state(false)
  let failure = $state<'credentials' | 'unexpected' | null>(null)
  let serverErrors = $state<Errors<'email' | 'password'>>({})

  const errors = $derived(
    sent ? { ...serverErrors, ...validateLogIn({ email, password }) } : {},
  )

  const fail = (reason: typeof failure) => {
    submitting = false
    failure = reason
    focusFirstError(form)
  }

  const onsubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    sent = true
    failure = null
    serverErrors = {}
    if (!isValid(validateLogIn({ email, password }))) {
      focusFirstError(form)
      return
    }
    submitting = true
    const { data, error } = await actions.logIn({ email, password })
    if (error) return fail('unexpected')
    if (!data.ok) {
      serverErrors = data.errors
      return fail(data.error ?? null)
    }
    await completeSignIn(data.name, redirect)
  }

  const busy = $derived(submitting || provider !== null)
</script>

<AppLocale>
  <AuthCard
    title={m['examples.music-streaming-app.auth.log_in_title']()}
    description={m['examples.music-streaming-app.auth.log_in_description']()}
  >
    <ProviderButtons
      {redirect}
      bind:pending={provider}
      disabled={submitting}
    />

    <form
      bind:this={form}
      novalidate
      {onsubmit}
    >
      <Stack.Root gap="lg">
        <TextField
          label={m['examples.music-streaming-app.auth.email']()}
          type="email"
          name="email"
          autocomplete="email"
          bind:value={email}
          error={errors.email && errorMessage(errors.email)}
          disabled={busy}
        />
        <PasswordField
          label={m['examples.music-streaming-app.auth.password']()}
          name="password"
          autocomplete="current-password"
          bind:value={password}
          error={errors.password && errorMessage(errors.password)}
          disabled={busy}
        >
          {#snippet aside()}
            <Link.Root
              href={withRedirect(localizeHref('/reset-password'), redirect)}
            >
              <Text.Root variant="body-sm"
                >{m[
                  'examples.music-streaming-app.auth.forgot_password'
                ]()}</Text.Root
              >
            </Link.Root>
          {/snippet}
        </PasswordField>

        {#if failure}
          <Text.Root
            tone="danger"
            role="alert"
          >
            {errorMessage(failure)}
          </Text.Root>
        {/if}

        <Button.Root
          type="submit"
          disabled={busy}
          aria-busy={submitting}
        >
          {#if submitting}
            <Spinner.Root
              size="sm"
              tone="current"
              label={m['examples.music-streaming-app.auth.pending']()}
            />
          {/if}
          {m['examples.music-streaming-app.auth.log_in_submit']()}
        </Button.Root>

        <Text.Root
          variant="caption"
          tone="muted"
        >
          {m['examples.music-streaming-app.auth.log_in_hint']({
            count: MIN_PASSWORD_LENGTH,
          })}
        </Text.Root>
      </Stack.Root>
    </form>

    {#snippet footer()}
      <Text.Root tone="muted"
        >{m['examples.music-streaming-app.auth.no_account']()}</Text.Root
      >
      <Link.Root href={withRedirect(localizeHref('/signup'), redirect)}>
        {m['examples.music-streaming-app.auth.sign_up_link']()}
      </Link.Root>
    {/snippet}
  </AuthCard>
</AppLocale>
