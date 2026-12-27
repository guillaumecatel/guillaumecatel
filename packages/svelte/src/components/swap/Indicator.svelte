<script lang="ts">
  import { Swap } from '@ark-ui/svelte/swap'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSwapVariants } from './context'

  interface Props extends Swap.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSwapVariants()
</script>

<Swap.Indicator
  data-component="Swap.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Swap.Indicator>
