<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'

  import { segmentGroup } from '@guillaumecatel/recipes/components/segment-group'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setSegmentGroupVariants } from './context'

  interface Props
    extends SegmentGroup.RootProps,
      VariantProps<typeof segmentGroup> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(segmentGroup({ size }))

  setSegmentGroupVariants({
    get slots() {
      return slots
    },
  })
</script>

<SegmentGroup.Root
  data-component="SegmentGroup.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.Root>
