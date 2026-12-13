<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.BodyProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.Body
  data-component="FloatingPanel.Body"
  bind:ref
  class={cx(tw.slots.body(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.Body>
