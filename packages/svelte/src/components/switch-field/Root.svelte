<script lang="ts">
  import * as Switch from '../switch'

  interface Props extends Omit<Switch.RootProps, 'children' | 'checked'> {
    label: string
    /** Reads the label without showing it: a switch at the end of a row. */
    labelHidden?: boolean
    checked?: boolean
  }

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    label,
    labelHidden = false,
    onCheckedChange,
    ...props
  }: Props = $props()
</script>

<Switch.Root
  data-component="SwitchField.Root"
  bind:ref
  {checked}
  onCheckedChange={(details) => {
    checked = details.checked
    onCheckedChange?.(details)
  }}
  {...props}
>
  <Switch.Control><Switch.Thumb /></Switch.Control>
  {#if !labelHidden}
    <Switch.Label>{label}</Switch.Label>
  {/if}
  <Switch.HiddenInput aria-label={labelHidden ? label : undefined} />
</Switch.Root>
