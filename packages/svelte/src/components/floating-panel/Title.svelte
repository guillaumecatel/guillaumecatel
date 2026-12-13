<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'
  import { cx } from 'tailwind-variants/utils'

  import { useFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.TitleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFloatingPanelVariants()
</script>

<FloatingPanel.Title
  data-component="FloatingPanel.Title"
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</FloatingPanel.Title>
