<script lang="ts">
  import type { Snippet } from 'svelte'

  import { useIcons } from '../../utilities/icons'
  import * as Checkbox from '../checkbox'

  interface Props extends Omit<Checkbox.RootProps, 'children' | 'checked'> {
    label: string
    checked?: boolean
    /** The mark; `check` of `Icons.Provider` by default. */
    indicator?: Snippet
  }

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    label,
    indicator,
    onCheckedChange,
    ...props
  }: Props = $props()

  const icons = useIcons()
  const check = $derived(indicator ?? icons.check)
</script>

<Checkbox.Root
  data-component="CheckboxField.Root"
  bind:ref
  {checked}
  onCheckedChange={(details) => {
    checked = details.checked === true
    onCheckedChange?.(details)
  }}
  {...props}
>
  <Checkbox.Control>
    <Checkbox.Indicator aria-hidden="true"
      >{@render check?.()}</Checkbox.Indicator
    >
  </Checkbox.Control>
  <Checkbox.Label>{label}</Checkbox.Label>
  <Checkbox.HiddenInput />
</Checkbox.Root>
