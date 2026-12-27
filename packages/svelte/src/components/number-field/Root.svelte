<script lang="ts">
  import { useLocaleContext } from '@ark-ui/svelte/locale'
  import type { Snippet } from 'svelte'

  import { useIcons } from '../../utilities/icons'
  import * as Field from '../field'
  import * as NumberInput from '../number-input'

  interface Props
    extends Omit<
      NumberInput.RootProps,
      | 'children'
      | 'defaultValue'
      | 'formatOptions'
      | 'invalid'
      | 'onValueChange'
      | 'value'
    > {
    /** Name of the field, above it. */
    label: string
    /** The number, `undefined` while the field is empty. */
    value?: number
    /** Explains the field, under it. */
    helper?: string
    /** Says what is wrong, in place of the helper: the field is invalid. */
    error?: string
    /** How the number is written: a price, a percentage. */
    format?: Intl.NumberFormatOptions
    /** Icon that adds a step; `increment` of `Icons.Provider` by default. */
    increment?: Snippet
    /** Icon that takes a step; `decrement` of `Icons.Provider` by default. */
    decrement?: Snippet
    onValueChange?: (value: number | undefined) => void
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    label,
    helper,
    error,
    format,
    size,
    required,
    disabled,
    readOnly,
    increment,
    decrement,
    onValueChange,
    class: className,
    ...props
  }: Props = $props()

  const icons = useIcons()
  const more = $derived(increment ?? icons.increment)
  const less = $derived(decrement ?? icons.decrement)

  // `NumberInput` holds the text of the field. What is typed stays as it is
  // ("1.", "1.50"): the number is written again only when it changes from
  // outside.
  const locale = useLocaleContext()
  const formatter = $derived(new Intl.NumberFormat(locale().locale, format))
  let typed = $state.raw<{ text: string; number: number | undefined }>()
  const text = $derived.by(() => {
    if (typed && typed.number === value) return typed.text
    return value === undefined ? '' : formatter.format(value)
  })
</script>

<Field.Root
  data-component="NumberField.Root"
  bind:ref
  class={className}
  invalid={Boolean(error)}
  {required}
  {disabled}
  {readOnly}
  {size}
>
  <NumberInput.Root
    {size}
    value={text}
    formatOptions={format}
    onValueChange={(details) => {
      const number = Number.isFinite(details.valueAsNumber)
        ? details.valueAsNumber
        : undefined
      typed = { text: details.value, number }
      if (number === value) return
      value = number
      onValueChange?.(number)
    }}
    {...props}
  >
    <NumberInput.Label>{label}<Field.RequiredIndicator /></NumberInput.Label>
    <NumberInput.Control>
      {#if less}
        <NumberInput.DecrementTrigger
          >{@render less()}</NumberInput.DecrementTrigger
        >
      {/if}
      <NumberInput.Input />
      {#if more}
        <NumberInput.IncrementTrigger
          >{@render more()}</NumberInput.IncrementTrigger
        >
      {/if}
    </NumberInput.Control>
  </NumberInput.Root>
  {#if error}
    <Field.ErrorText>{error}</Field.ErrorText>
  {:else if helper}
    <Field.HelperText>{helper}</Field.HelperText>
  {/if}
</Field.Root>
