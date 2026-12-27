<script lang="ts">
  import { Splitter } from '@ark-ui/svelte/splitter'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSplitterVariants } from './context'

  interface Props extends Splitter.ResizeTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSplitterVariants()
</script>

<Splitter.ResizeTrigger
  data-component="Splitter.ResizeTrigger"
  bind:ref
  class={cx(tw.slots.resizeTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Splitter.ResizeTrigger>
