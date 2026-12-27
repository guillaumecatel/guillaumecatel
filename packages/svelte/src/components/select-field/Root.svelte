<script lang="ts">
  import type { Snippet } from 'svelte'

  import { selectField } from '@guillaumecatel/recipes/components/select-field'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useIcons } from '../../utilities/icons'
  import * as Portal from '../../utilities/portal'
  import * as Field from '../field'
  import * as Select from '../select'

  interface Option {
    value: string
    label: string
    disabled?: boolean
  }

  interface Props {
    ref?: HTMLDivElement | null
    /** Name of the field, above it. */
    label: string
    /** Reads the label without showing it: a filter whose value says enough. */
    labelHidden?: boolean
    /** As wide as its value, not as its container: a filter in a toolbar. */
    fit?: boolean
    options: Option[]
    /** Value chosen, `''` when there is none. */
    value?: string
    /** Adds a first choice with no value ("All countries", "None"). */
    emptyLabel?: string
    /** Shown while nothing is chosen. */
    placeholder?: string
    /** Explains the field, under it. */
    helper?: string
    /** Says what is wrong, in place of the helper: the field is invalid. */
    error?: string
    /** Name of the value in a form. */
    name?: string
    required?: boolean
    disabled?: boolean
    size?: Select.RootProps['size']
    /** Icon of the trigger; `expand` of `Icons.Provider` by default. */
    indicator?: Snippet
    /** Mark of the chosen option; `check` of `Icons.Provider` by default. */
    itemIndicator?: Snippet
    onValueChange?: (value: string) => void
    class?: string
  }

  let {
    ref = $bindable(null),
    value = $bindable(''),
    label,
    labelHidden = false,
    fit = false,
    options,
    emptyLabel,
    placeholder,
    helper,
    error,
    name,
    required,
    disabled,
    size,
    indicator,
    itemIndicator,
    onValueChange,
    class: className,
  }: Props = $props()

  const slots = $derived(selectField({ fit, labelHidden }))

  const icons = useIcons()
  const expand = $derived(indicator ?? icons.expand)
  const check = $derived(itemIndicator ?? icons.check)

  const hasEmpty = $derived(emptyLabel !== undefined)
  const collection = $derived(
    Select.createListCollection<Option>({
      items:
        emptyLabel === undefined
          ? options
          : [{ value: '', label: emptyLabel }, ...options],
    }),
  )
</script>

<Field.Root
  data-component="SelectField.Root"
  bind:ref
  class={cx(slots.root(), className)}
  invalid={Boolean(error)}
  {required}
  {disabled}
  {size}
>
  <Select.Root
    {collection}
    {name}
    {size}
    value={value || hasEmpty ? [value] : []}
    onValueChange={(details) => {
      value = details.value[0] ?? ''
      onValueChange?.(value)
    }}
    positioning={fit ? { placement: 'bottom-end' } : { sameWidth: true }}
  >
    <Select.Label class={slots.label()}
      >{label}<Field.RequiredIndicator /></Select.Label
    >
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText {placeholder} />
        {#if expand}
          <Select.Indicator aria-hidden="true"
            >{@render expand()}</Select.Indicator
          >
        {/if}
      </Select.Trigger>
    </Select.Control>
    <Portal.Root>
      <Select.Positioner>
        <Select.Content>
          {#each collection.items as item (item.value)}
            <Select.Item {item}>
              <Select.ItemText>{item.label}</Select.ItemText>
              {#if check}
                <Select.ItemIndicator aria-hidden="true"
                  >{@render check()}</Select.ItemIndicator
                >
              {/if}
            </Select.Item>
          {/each}
        </Select.Content>
      </Select.Positioner>
    </Portal.Root>
    <Select.HiddenSelect />
  </Select.Root>
  {#if error}
    <Field.ErrorText>{error}</Field.ErrorText>
  {:else if helper}
    <Field.HelperText>{helper}</Field.HelperText>
  {/if}
</Field.Root>
