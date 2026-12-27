<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.PositionerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.Positioner
  data-component="FloatingPanel.Positioner"
  bind:ref
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.Positioner>
