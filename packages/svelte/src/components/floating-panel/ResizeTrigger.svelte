<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.ResizeTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.ResizeTrigger
  data-component="FloatingPanel.ResizeTrigger"
  bind:ref
  class={cx(tw.slots.resizeTrigger(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.ResizeTrigger>
