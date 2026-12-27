<script lang="ts">
  import { Splitter } from '@ark-ui/svelte/splitter'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSplitterVariants } from './context'

  interface Props extends Splitter.ResizeTriggerIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSplitterVariants()
</script>

<Splitter.ResizeTriggerIndicator
  data-component="Splitter.ResizeTriggerIndicator"
  bind:ref
  class={cx(tw.slots.resizeTriggerIndicator(), className)}
  {...props}
>
  {@render children?.()}
</Splitter.ResizeTriggerIndicator>
