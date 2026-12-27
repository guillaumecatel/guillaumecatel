<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.ArrowProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.Arrow
  data-component="Popover.Arrow"
  bind:ref
  class={cx(tw.slots.arrow(), className)}
  {...props}
>
  {@render children?.()}
</Popover.Arrow>
