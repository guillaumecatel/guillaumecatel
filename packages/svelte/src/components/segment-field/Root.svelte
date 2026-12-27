<script lang="ts">
  import * as SegmentGroup from '../segment-group'

  interface Props
    extends Omit<
      SegmentGroup.RootProps,
      'children' | 'defaultValue' | 'onValueChange' | 'value'
    > {
    /** Names the choice: read, not shown. */
    label: string
    options: { value: string; label: string; disabled?: boolean }[]
    /** Value chosen; the first option by default. */
    value?: string
    onValueChange?: (value: string) => void
  }

  let {
    ref = $bindable(null),
    label,
    options,
    value = $bindable(options[0]?.value ?? ''),
    orientation = 'horizontal',
    onValueChange,
    ...props
  }: Props = $props()
</script>

<SegmentGroup.Root
  data-component="SegmentField.Root"
  bind:ref
  {value}
  {orientation}
  onValueChange={(details) => {
    value = details.value ?? ''
    onValueChange?.(value)
  }}
  {...props}
>
  <SegmentGroup.Label>{label}</SegmentGroup.Label>
  <SegmentGroup.Indicator />
  {#each options as option (option.value)}
    <SegmentGroup.Item
      value={option.value}
      disabled={option.disabled}
    >
      <SegmentGroup.ItemText>{option.label}</SegmentGroup.ItemText>
      <SegmentGroup.ItemControl />
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
  {/each}
</SegmentGroup.Root>
