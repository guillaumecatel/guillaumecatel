<script lang="ts">
  import * as Field from '../field'
  import * as PinInput from '../pin-input'

  interface Props {
    ref?: HTMLDivElement | null
    /** Name of the field, above it. */
    label: string
    /** The code typed so far. */
    value?: string
    /** Number of digits. */
    length?: number
    /** Explains the field, under it. */
    helper?: string
    /** Says what is wrong, in place of the helper: the field is invalid. */
    error?: string
    /** Name of the code in a form. */
    name?: string
    required?: boolean
    disabled?: boolean
    size?: PinInput.RootProps['size']
    onValueChange?: (code: string) => void
    /** Every digit is there: the code can be sent. */
    onComplete?: (code: string) => void
    class?: string
  }

  let {
    ref = $bindable(null),
    value = $bindable(''),
    label,
    length = 6,
    helper,
    error,
    name,
    required,
    disabled,
    size,
    onValueChange,
    onComplete,
    class: className,
  }: Props = $props()

  /** One cell per digit, the empty ones last. */
  const cells = $derived(
    Array.from({ length }, (_, index) => value.charAt(index)),
  )
</script>

<Field.Root
  data-component="CodeField.Root"
  bind:ref
  class={className}
  invalid={Boolean(error)}
  {required}
  {disabled}
  {size}
>
  <PinInput.Root
    value={cells}
    onValueChange={(details) => {
      value = details.valueAsString
      onValueChange?.(value)
    }}
    onValueComplete={(details) => onComplete?.(details.valueAsString)}
    otp
    type="numeric"
    {name}
    {size}
  >
    <PinInput.Label>{label}<Field.RequiredIndicator /></PinInput.Label>
    <PinInput.Control>
      {#each cells as _, index (index)}
        <PinInput.Input {index} />
      {/each}
    </PinInput.Control>
    <PinInput.HiddenInput />
  </PinInput.Root>
  {#if error}
    <Field.ErrorText>{error}</Field.ErrorText>
  {:else if helper}
    <Field.HelperText>{helper}</Field.HelperText>
  {/if}
</Field.Root>
