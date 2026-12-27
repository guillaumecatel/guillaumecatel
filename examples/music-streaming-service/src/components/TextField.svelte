<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  import * as Field from '@guillaumecatel/svelte/components/field'

  interface Props {
    label: string
    value: string
    /** Shown under the field, in place of the helper. */
    error?: string
    helper?: string
    type?: 'text' | 'email'
    name?: string
    autocomplete?: HTMLInputAttributes['autocomplete']
    disabled?: boolean
  }

  let {
    label,
    value = $bindable(),
    error,
    helper,
    type = 'text',
    name,
    autocomplete,
    disabled,
  }: Props = $props()
</script>

<Field.Root
  invalid={error !== undefined}
  {disabled}
  required
>
  <Field.Label>{label}</Field.Label>
  <Field.Input
    bind:value
    {type}
    {name}
    {autocomplete}
  />
  {#if error}
    <Field.ErrorText>{error}</Field.ErrorText>
  {:else if helper}
    <Field.HelperText>{helper}</Field.HelperText>
  {/if}
</Field.Root>
