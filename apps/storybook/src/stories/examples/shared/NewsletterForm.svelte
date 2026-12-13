<script lang="ts">
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Field from '@guillaumecatel/svelte/components/field'

  import { m } from '../../../translations/messages.js'

  /**
   * Email sign-up shared by the examples: an underlined field and a submit
   * button, validated on submit, with the result announced in a live region.
   */
  interface Props {
    /** Id of the heading that names the form. */
    labelledby: string
    /** Label of the submit button. */
    submitLabel?: string
    class?: string
  }

  let {
    labelledby,
    submitLabel = m.newsletter_subscribe(),
    class: className = '',
  }: Props = $props()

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
  class="flex w-full flex-col gap-sm {className}"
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
      <Field.Label class="sr-only">{m.common_email()}</Field.Label>
      <Field.Input
        bind:ref={input}
        bind:value={email}
        type="email"
        name="email"
        autocomplete="email"
        placeholder={m.newsletter_placeholder()}
        oninput={() => (invalid = false)}
      />
      <Field.ErrorText>{m.newsletter_error()}</Field.ErrorText>
    </Field.Root>
    <Button.Root type="submit">{submitLabel}</Button.Root>
  </div>
  <p
    class="text-caption text-fg-muted"
    role="status"
  >
    {#if submitted}
      {m.newsletter_success({ email: submitted })}
    {:else}
      {m.newsletter_note()}
    {/if}
  </p>
</form>
