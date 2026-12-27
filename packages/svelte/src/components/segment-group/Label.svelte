<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSegmentGroupVariants } from './context'

  interface Props extends SegmentGroup.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSegmentGroupVariants()
</script>

<SegmentGroup.Label
  data-component="SegmentGroup.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.Label>
