<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'
  import { cx } from 'tailwind-variants/utils'

  import { useSegmentGroupVariants } from './context'

  interface Props extends SegmentGroup.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSegmentGroupVariants()
</script>

<SegmentGroup.Indicator
  data-component="SegmentGroup.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.Indicator>
