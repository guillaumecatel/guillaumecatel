<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.ArrowTipProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.ArrowTip
  data-component="Popover.ArrowTip"
  bind:ref
  class={cx(tw.slots.arrowTip(), className)}
  {...props}
>
  {@render children?.()}
</Popover.ArrowTip>
