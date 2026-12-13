<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'
  import { cx } from 'tailwind-variants/utils'

  import { useHoverCardVariants } from './context'

  interface Props extends HoverCard.ArrowProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useHoverCardVariants()
</script>

<HoverCard.Arrow
  data-component="HoverCard.Arrow"
  bind:ref
  class={cx(tw.slots.arrow(), className)}
  {...props}
>
  {@render children?.()}
</HoverCard.Arrow>
