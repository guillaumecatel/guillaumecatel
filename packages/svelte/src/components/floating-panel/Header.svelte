<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.HeaderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.Header
  data-component="FloatingPanel.Header"
  bind:ref
  class={cx(tw.slots.header(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.Header>
