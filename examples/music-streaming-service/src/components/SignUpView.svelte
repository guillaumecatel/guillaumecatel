<script lang="ts">
  import { actions } from 'astro:actions'
  import CheckIcon from '@lucide/svelte/icons/check'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Checkbox from '@guillaumecatel/svelte/components/checkbox'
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
    validateSignUp,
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

  let name = $state('')
  let email = $state('')
  let password = $state('')
  let terms = $state(false)
  let form = $state<HTMLElement | null>(null)
  let submitting = $state(false)
  let provider = $state<Provider | null>(null)
  /** Errors show once the form was sent, then follow the typing. */
  let sent = $state(false)
  let failed = $state(false)
  let serverErrors = $state<Errors<'name' | 'email' | 'password' | 'terms'>>({})

  const values = $derived({ name, email, password, terms })
  const errors = $derived(
    sent ? { ...serverErrors, ...validateSignUp(values) } : {},
  )

  const onsubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    sent = true
    failed = false
    serverErrors = {}
    if (!isValid(validateSignUp(values))) {
      focusFirstError(form)
      return
    }
    submitting = true
    const { data, error } = await actions.signUp(values)
    if (error || !data.ok) {
      submitting = false
      failed = Boolean(error)
      if (!error && !data.ok) serverErrors = data.errors
      focusFirstError(form)
      return
    }
    await completeSignIn(data.name, redirect)
  }

  const busy = $derived(submitting || provider !== null)
</script>

<AppLocale>
  <AuthCard
    title={m['examples.music-streaming-app.auth.sign_up_title']()}
    description={m['examples.music-streaming-app.auth.sign_up_description']()}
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
          label={m['examples.music-streaming-app.auth.name']()}
          name="name"
          autocomplete="name"
          bind:value={name}
          error={errors.name && errorMessage(errors.name)}
          disabled={busy}
        />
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
          autocomplete="new-password"
          bind:value={password}
          helper={m['examples.music-streaming-app.auth.password_helper']({
            count: MIN_PASSWORD_LENGTH,
          })}
          error={errors.password && errorMessage(errors.password)}
          disabled={busy}
        />

        <Stack.Root gap="2xs">
          <Checkbox.Root
            bind:checked={terms}
            invalid={errors.terms !== undefined}
            disabled={busy}
            name="terms"
          >
            <Checkbox.Control>
              <Checkbox.Indicator aria-hidden="true"
                ><CheckIcon /></Checkbox.Indicator
              >
            </Checkbox.Control>
            <Checkbox.Label
              >{m['examples.music-streaming-app.auth.terms']()}</Checkbox.Label
            >
            <Checkbox.HiddenInput />
          </Checkbox.Root>
          {#if errors.terms}
            <Text.Root
              variant="body-sm"
              tone="danger"
            >
              {errorMessage(errors.terms)}
            </Text.Root>
          {/if}
        </Stack.Root>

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
          {m['examples.music-streaming-app.auth.sign_up_submit']()}
        </Button.Root>
      </Stack.Root>
    </form>

    {#snippet footer()}
      <Text.Root tone="muted"
        >{m['examples.music-streaming-app.auth.have_account']()}</Text.Root
      >
      <Link.Root href={withRedirect(localizeHref('/login'), redirect)}>
        {m['examples.music-streaming-app.auth.log_in_link']()}
      </Link.Root>
    {/snippet}
  </AuthCard>
</AppLocale>
