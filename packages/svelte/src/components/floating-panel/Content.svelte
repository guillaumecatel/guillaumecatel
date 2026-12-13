<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.Content
  data-component="FloatingPanel.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.Content>
