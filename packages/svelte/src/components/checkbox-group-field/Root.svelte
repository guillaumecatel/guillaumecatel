<script lang="ts">
  import type { Snippet } from 'svelte'

  import { checkboxGroupField } from '@guillaumecatel/recipes/components/checkbox-group-field'

  import * as Inline from '../../layout/inline'
  import { useIcons } from '../../utilities/icons'
  import * as Checkbox from '../checkbox'
  import * as Fieldset from '../fieldset'

  interface Props
    extends Omit<Fieldset.RootProps, 'children' | 'invalid' | 'name'> {
    /** What is chosen, above the checkboxes. */
    legend: string
    options: { value: string; label: string; disabled?: boolean }[]
    /** Values checked. */
    value?: string[]
    /** Explains the choice, under it. */
    helper?: string
    /** Says what is wrong, in place of the helper: the group is invalid. */
    error?: string
    /** Name of the values in a form. */
    name?: string
    /** The mark; `check` of `Icons.Provider` by default. */
    indicator?: Snippet
    onValueChange?: (value: string[]) => void
  }

  let {
    ref = $bindable(null),
    value = $bindable([]),
    legend,
    options,
    helper,
    error,
    name,
    indicator,
    onValueChange,
    ...props
  }: Props = $props()

  const slots = checkboxGroupField()

  const icons = useIcons()
  const check = $derived(indicator ?? icons.check)
</script>

<Fieldset.Root
  data-component="CheckboxGroupField.Root"
  bind:ref
  invalid={Boolean(error)}
  {...props}
>
  <Fieldset.Legend>{legend}</Fieldset.Legend>
  <Checkbox.Group
    bind:value
    {name}
    {onValueChange}
  >
    <Inline.Root gap="md">
      {#each options as option (option.value)}
        <Checkbox.Root
          value={option.value}
          disabled={option.disabled}
        >
          <Checkbox.Control>
            <Checkbox.Indicator aria-hidden="true"
              >{@render check?.()}</Checkbox.Indicator
            >
          </Checkbox.Control>
          <Checkbox.Label>{option.label}</Checkbox.Label>
          <Checkbox.HiddenInput />
        </Checkbox.Root>
      {/each}
    </Inline.Root>
  </Checkbox.Group>
  {#if error}
    <Fieldset.ErrorText class={slots.errorText()}>{error}</Fieldset.ErrorText>
  {:else if helper}
    <Fieldset.HelperText>{helper}</Fieldset.HelperText>
  {/if}
</Fieldset.Root>
