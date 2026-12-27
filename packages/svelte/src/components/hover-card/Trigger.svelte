<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useHoverCardVariants } from './context'

  interface Props extends HoverCard.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useHoverCardVariants()
</script>

<HoverCard.Trigger
  data-component="HoverCard.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</HoverCard.Trigger>
