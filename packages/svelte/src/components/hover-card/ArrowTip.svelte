<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useHoverCardVariants } from './context'

  interface Props extends HoverCard.ArrowTipProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useHoverCardVariants()
</script>

<HoverCard.ArrowTip
  data-component="HoverCard.ArrowTip"
  bind:ref
  class={cx(tw.slots.arrowTip(), className)}
  {...props}
>
  {@render children?.()}
</HoverCard.ArrowTip>
