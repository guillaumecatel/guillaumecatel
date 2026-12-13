<script lang="ts">
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Field from '@guillaumecatel/svelte/components/field'

  import { m } from '../../../translations/messages.js'

  interface Props {
    /** Id of the heading that names the form. */
    labelledby: string
  }

  let { labelledby }: Props = $props()

  let email = $state('')
  let invalid = $state(false)
  let submitted = $state<string | null>(null)
  let input = $state<HTMLInputElement | null>(null)

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  function submit(event: SubmitEvent) {
    event.preventDefault()
    invalid = !EMAIL.test(email.trim())
    if (invalid) {
      input?.focus()
      return
    }
    submitted = email.trim()
    email = ''
  }
</script>

<form
  class="flex w-full max-w-layout-lg flex-col gap-sm"
  aria-labelledby={labelledby}
  novalidate
  onsubmit={submit}
>
  <div class="flex flex-col gap-sm sm:flex-row sm:items-start">
    <Field.Root
      {invalid}
      required
      class="flex-1"
    >
      <Field.Label class="sr-only">{m.signup_email()}</Field.Label>
      <Field.Input
        bind:ref={input}
        bind:value={email}
        type="email"
        name="email"
        autocomplete="email"
        placeholder={m.signup_placeholder()}
        oninput={() => (invalid = false)}
      />
      <Field.ErrorText>{m.signup_error()}</Field.ErrorText>
    </Field.Root>
    <Button.Root
      type="submit"
      size="md"
      >{m.landing_start_trial()}</Button.Root
    >
  </div>
  <p
    class="text-body-sm text-fg-muted"
    role="status"
  >
    {#if submitted}
      {m.signup_success({ email: submitted })}
    {:else}
      {m.signup_note()}
    {/if}
  </p>
</form>
