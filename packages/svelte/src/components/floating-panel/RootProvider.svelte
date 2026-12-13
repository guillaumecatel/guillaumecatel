<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'

  import { setFloatingPanelVariants } from './context'
  import { styles } from './styles'

  interface Props extends FloatingPanel.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setFloatingPanelVariants({ slots })
</script>

<FloatingPanel.RootProvider {...props}>
  {@render children?.()}
</FloatingPanel.RootProvider>
