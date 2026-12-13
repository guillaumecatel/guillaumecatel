<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  import { setHoverCardVariants } from './context'
  import { styles } from './styles'

  interface Props extends HoverCard.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setHoverCardVariants({ slots })
</script>

<HoverCard.RootProvider {...props}>
  {@render children?.()}
</HoverCard.RootProvider>
