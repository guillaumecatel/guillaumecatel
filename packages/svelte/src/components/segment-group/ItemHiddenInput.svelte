<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSegmentGroupVariants } from './context'

  interface Props extends Omit<SegmentGroup.ItemHiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useSegmentGroupVariants()
</script>

<SegmentGroup.ItemHiddenInput
  data-component="SegmentGroup.ItemHiddenInput"
  bind:ref
  class={cx(tw.slots.itemHiddenInput(), className)}
  {...props}
/>
