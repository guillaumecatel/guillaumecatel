<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.StageTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.StageTrigger
  data-component="FloatingPanel.StageTrigger"
  bind:ref
  class={cx(tw.slots.stageTrigger(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.StageTrigger>
