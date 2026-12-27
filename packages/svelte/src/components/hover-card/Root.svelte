<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  import { hoverCard } from '@guillaumecatel/recipes/components/hover-card'

  import { setHoverCardVariants } from './context'

  interface Props extends HoverCard.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = hoverCard()

  setHoverCardVariants({ slots })
</script>

<HoverCard.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</HoverCard.Root>
