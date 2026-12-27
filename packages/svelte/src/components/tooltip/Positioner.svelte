<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTooltipVariants } from './context'

  interface Props extends Tooltip.PositionerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTooltipVariants()
</script>

<Tooltip.Positioner
  data-component="Tooltip.Positioner"
  bind:ref
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</Tooltip.Positioner>
