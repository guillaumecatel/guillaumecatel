<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements'

  import * as Field from '../field'

  interface Props extends Omit<HTMLTextareaAttributes, 'value' | 'children'> {
    /** The HTMLTextAreaElement; `class` goes to the field around it. */
    ref?: HTMLTextAreaElement | null
    /** Name of the field, above it. */
    label: string
    value?: string
    /** Explains the field, under it. */
    helper?: string
    /** Says what is wrong, in place of the helper: the field is invalid. */
    error?: string
    /** Marks the field invalid and keeps the helper (too short for now). */
    invalid?: boolean
    size?: Field.RootProps['size']
  }

  let {
    ref = $bindable(null),
    value = $bindable(''),
    label,
    helper,
    error,
    invalid = false,
    size,
    required,
    disabled,
    readonly,
    class: className,
    ...props
  }: Props = $props()
</script>

<Field.Root
  data-component="TextareaField.Root"
  class={className}
  invalid={invalid || Boolean(error)}
  required={required ?? undefined}
  disabled={disabled ?? undefined}
  readOnly={readonly ?? undefined}
  {size}
>
  <Field.Label>{label}<Field.RequiredIndicator /></Field.Label>
  <Field.Textarea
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
