<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'
  import { cx } from 'tailwind-variants/utils'

  import { useHoverCardVariants } from './context'

  interface Props extends HoverCard.PositionerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useHoverCardVariants()
</script>

<HoverCard.Positioner
  data-component="HoverCard.Positioner"
  bind:ref
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</HoverCard.Positioner>
