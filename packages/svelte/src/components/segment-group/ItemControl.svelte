<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSegmentGroupVariants } from './context'

  interface Props extends SegmentGroup.ItemControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSegmentGroupVariants()
</script>

<SegmentGroup.ItemControl
  data-component="SegmentGroup.ItemControl"
  bind:ref
  class={cx(tw.slots.itemControl(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.ItemControl>
