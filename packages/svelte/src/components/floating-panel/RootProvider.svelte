<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'

  import { floatingPanel } from '@guillaumecatel/recipes/components/floating-panel'

  import { setFloatingPanelVariants } from './context'

  interface Props extends FloatingPanel.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = floatingPanel()

  setFloatingPanelVariants({ slots })
</script>

<FloatingPanel.RootProvider {...props}>
  {@render children?.()}
</FloatingPanel.RootProvider>
