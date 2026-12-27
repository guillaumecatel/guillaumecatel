<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTooltipVariants } from './context'

  interface Props extends Tooltip.ArrowTipProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTooltipVariants()
</script>

<Tooltip.ArrowTip
  data-component="Tooltip.ArrowTip"
  bind:ref
  class={cx(tw.slots.arrowTip(), className)}
  {...props}
>
  {@render children?.()}
</Tooltip.ArrowTip>
