<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  import { hoverCard } from '@guillaumecatel/recipes/components/hover-card'

  import { setHoverCardVariants } from './context'

  interface Props extends HoverCard.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = hoverCard()

  setHoverCardVariants({ slots })
</script>

<HoverCard.RootProvider {...props}>
  {@render children?.()}
</HoverCard.RootProvider>
