<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  import { setHoverCardVariants } from './context'
  import { styles } from './styles'

  interface Props extends HoverCard.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = styles()

  setHoverCardVariants({ slots })
</script>

<HoverCard.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</HoverCard.Root>
