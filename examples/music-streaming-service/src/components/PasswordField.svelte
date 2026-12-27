<script lang="ts">
  import EyeIcon from '@lucide/svelte/icons/eye'
  import EyeOffIcon from '@lucide/svelte/icons/eye-off'
  import type { Snippet } from 'svelte'

  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as PasswordInput from '@guillaumecatel/svelte/components/password-input'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '#/messages/messages'

  interface Props {
    label: string
    value: string
    /** Shown under the field, in place of the helper. */
    error?: string
    helper?: string
    name?: string
    /** `current-password` to log in, `new-password` to choose one. */
    autocomplete: 'current-password' | 'new-password'
    disabled?: boolean
    /** Beside the label: a link to reset the password. */
    aside?: Snippet
  }

  let {
    label,
    value = $bindable(),
    error,
    helper,
    name,
    autocomplete,
    disabled,
    aside,
  }: Props = $props()

  const translations = {
    visibilityTrigger: (visible: boolean) =>
      visible
        ? m['examples.music-streaming-app.auth.hide_password']()
        : m['examples.music-streaming-app.auth.show_password'](),
  }
</script>

<!-- The field gives the input its state (invalid, required) and its texts. -->
<Field.Root
  invalid={error !== undefined}
  {disabled}
  required
>
  <PasswordInput.Root
    autoComplete={autocomplete}
    {translations}
  >
    <Stack.Root
      direction="row"
      justify="between"
      align="baseline"
      gap="sm"
    >
      <PasswordInput.Label>{label}</PasswordInput.Label>
      {@render aside?.()}
    </Stack.Root>
    <PasswordInput.Control>
      <PasswordInput.Input
        bind:value
        {name}
      />
      <PasswordInput.VisibilityTrigger>
        <PasswordInput.Indicator>
          <EyeOffIcon />
          {#snippet fallback()}
            <EyeIcon />
          {/snippet}
        </PasswordInput.Indicator>
      </PasswordInput.VisibilityTrigger>
    </PasswordInput.Control>
  </PasswordInput.Root>
  {#if error}
    <Field.ErrorText>{error}</Field.ErrorText>
  {:else if helper}
    <Field.HelperText>{helper}</Field.HelperText>
  {/if}
</Field.Root>
