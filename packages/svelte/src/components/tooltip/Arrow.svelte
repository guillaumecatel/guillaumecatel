<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTooltipVariants } from './context'

  interface Props extends Tooltip.ArrowProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTooltipVariants()
</script>

<Tooltip.Arrow
  data-component="Tooltip.Arrow"
  bind:ref
  class={cx(tw.slots.arrow(), className)}
  {...props}
>
  {@render children?.()}
</Tooltip.Arrow>
