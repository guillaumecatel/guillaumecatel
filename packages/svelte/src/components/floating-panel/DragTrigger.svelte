<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.DragTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.DragTrigger
  data-component="FloatingPanel.DragTrigger"
  bind:ref
  class={cx(tw.slots.dragTrigger(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.DragTrigger>
