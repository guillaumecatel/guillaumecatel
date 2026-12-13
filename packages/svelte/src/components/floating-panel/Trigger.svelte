<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.Trigger
  data-component="FloatingPanel.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.Trigger>
