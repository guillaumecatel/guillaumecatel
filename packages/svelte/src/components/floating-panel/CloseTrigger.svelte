<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.CloseTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.CloseTrigger
  data-component="FloatingPanel.CloseTrigger"
  bind:ref
  class={cx(tw.slots.closeTrigger(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.CloseTrigger>
