<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useHoverCardVariants } from './context'

  interface Props extends HoverCard.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useHoverCardVariants()
</script>

<HoverCard.Content
  data-component="HoverCard.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</HoverCard.Content>
