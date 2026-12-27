<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  import * as Field from '../field'

  interface Props
    extends Omit<HTMLInputAttributes, 'size' | 'value' | 'children'> {
    /** The HTMLInputElement; `class` goes to the field around it. */
    ref?: HTMLInputElement | null
    /** Name of the field, above it. */
    label: string
    value?: string
    /** Explains the field, under it. */
    helper?: string
    /** Says what is wrong, in place of the helper: the field is invalid. */
    error?: string
    size?: Field.RootProps['size']
  }

  let {
    ref = $bindable(null),
    value = $bindable(''),
    label,
    helper,
    error,
    size,
    required,
    disabled,
    readonly,
    class: className,
    ...props
  }: Props = $props()
</script>

<Field.Root
  data-component="TextField.Root"
  class={className}
  invalid={Boolean(error)}
  required={required ?? undefined}
  disabled={disabled ?? undefined}
  readOnly={readonly ?? undefined}
  {size}
>
  <Field.Label>{label}<Field.RequiredIndicator /></Field.Label>
  <Field.Input
    bind:ref
    bind:value
    {...props}
  />
  {#if error}
    <Field.ErrorText>{error}</Field.ErrorText>
  {:else if helper}
    <Field.HelperText>{helper}</Field.HelperText>
  {/if}
</Field.Root>
