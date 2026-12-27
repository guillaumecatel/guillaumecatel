<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'

  import { floatingPanel } from '@guillaumecatel/recipes/components/floating-panel'

  import { setFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.RootProps {}

  let {
    open = $bindable(),
    position = $bindable(),
    size = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = floatingPanel()

  setFloatingPanelVariants({ slots })
</script>

<FloatingPanel.Root
  bind:open
  bind:position
  bind:size
  {...props}
>
  {@render children?.()}
</FloatingPanel.Root>
