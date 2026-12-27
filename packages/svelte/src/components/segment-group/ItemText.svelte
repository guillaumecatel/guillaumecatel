<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSegmentGroupVariants } from './context'

  interface Props extends SegmentGroup.ItemTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSegmentGroupVariants()
</script>

<SegmentGroup.ItemText
  data-component="SegmentGroup.ItemText"
  bind:ref
  class={cx(tw.slots.itemText(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.ItemText>
