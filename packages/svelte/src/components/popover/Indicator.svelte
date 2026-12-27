<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.Indicator
  data-component="Popover.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Popover.Indicator>
